import { Module } from '@nestjs/common';
import { ForecastModule } from './forecast/forecast.module';
import { FeedbackModule } from './feedback/feedback.module';
import { CampaignsModule } from './campaigns';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    AuthModule,
    ForecastModule, 
    FeedbackModule,
    ...(process.env.FEATURE_CAMPAIGNS === 'true' ? [CampaignsModule] : [])
  ],
})
export class AppModule {}

