import { IsString, IsIn, IsNotEmpty, MaxLength } from 'class-validator';

export class CreateFeedbackDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(500, { message: 'Message must not exceed 500 characters' })
  message: string;

  @IsString()
  @IsIn(['positive', 'negative', 'neutral'], {
    message: 'Sentiment must be positive, negative, or neutral',
  })
  sentiment: 'positive' | 'negative' | 'neutral';

  @IsString()
  @IsNotEmpty()
  @MaxLength(100, { message: 'Author name must not exceed 100 characters' })
  author: string;

  @IsString()
  @IsIn(['bug', 'feature', 'performance', 'general'], {
    message: 'Category must be bug, feature, performance, or general',
  })
  category: 'bug' | 'feature' | 'performance' | 'general';
}