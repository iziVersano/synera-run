import { Injectable } from '@nestjs/common';
import { CreateFeedbackDto } from './dto/create-feedback.dto';

export interface Feedback {
  id: string;
  message: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  author: string;
  timestamp: string;
  category: 'bug' | 'feature' | 'performance' | 'general';
}

@Injectable()
export class FeedbackService {
  private feedbacks: Feedback[] = [
    {
      id: '1',
      message: 'The new deployment pipeline is working great! Reduced our release time by 50%.',
      sentiment: 'positive',
      author: 'Sarah Chen',
      timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
      category: 'performance',
    },
    {
      id: '2',
      message: 'Experiencing some latency issues with the API endpoints during peak hours.',
      sentiment: 'negative',
      author: 'Mike Rodriguez',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
      category: 'performance',
    },
    {
      id: '3',
      message: 'Would love to see more detailed error logging in the dashboard.',
      sentiment: 'neutral',
      author: 'Alex Kim',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(),
      category: 'feature',
    },
  ];

  getRecentFeedback(): Feedback[] {
    return this.feedbacks
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .slice(0, 10);
  }

  createFeedback(createFeedbackDto: CreateFeedbackDto): Feedback {
    const feedback: Feedback = {
      id: (this.feedbacks.length + 1).toString(),
      ...createFeedbackDto,
      timestamp: new Date().toISOString(),
    };
    
    this.feedbacks.push(feedback);
    return feedback;
  }
}