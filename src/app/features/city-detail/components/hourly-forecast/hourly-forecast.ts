import { DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { WeatherConditionPipe } from '@app/shared/pipes/weather-condition-pipe';
import { WeatherDatePipe } from '@app/shared/pipes/weather-date-pipe';

@Component({
  selector: 'app-hourly-forecast',
  imports: [DatePipe, WeatherDatePipe, WeatherConditionPipe],
  templateUrl: './hourly-forecast.html',
  styleUrl: './hourly-forecast.scss',
})
export class HourlyForecast {
  hourlyForecast = input.required<any[]>();
  temperatureUnit = input.required<'C' | 'F'>();
}
