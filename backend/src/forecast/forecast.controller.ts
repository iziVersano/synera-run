import { Controller, Get } from '@nestjs/common';
import { ForecastService, ForecastResponse } from './forecast.service';

@Controller('forecast')
export class ForecastController {
  constructor(private readonly forecastService: ForecastService) {}

  @Get()
  getForecast(): ForecastResponse {
    return this.forecastService.getForecastData();
  }
}