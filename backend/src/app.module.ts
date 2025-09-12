import { Module } from '@nestjs/common';
import { ForecastModule } from './forecast/forecast.module';
import { FeedbackModule } from './feedback/feedback.module';

@Module({
  imports: [ForecastModule, FeedbackModule],
})
export class AppModule {}