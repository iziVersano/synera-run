import { Controller, Get, Post, Body } from '@nestjs/common';
import { FeedbackService, Feedback } from './feedback.service';
import { CreateFeedbackDto } from './dto/create-feedback.dto';

@Controller('feedback')
export class FeedbackController {
  constructor(private readonly feedbackService: FeedbackService) {}

  @Get('recent')
  getRecentFeedback(): Feedback[] {
    return this.feedbackService.getRecentFeedback();
  }

  @Post()
  createFeedback(@Body() createFeedbackDto: CreateFeedbackDto): Feedback {
    return this.feedbackService.createFeedback(createFeedbackDto);
  }
}