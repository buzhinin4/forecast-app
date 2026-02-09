import { DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { WeatherConditionPipe } from '@app/shared/pipes/weather-condition-pipe';
import { WeatherDatePipe } from '@app/shared/pipes/weather-date-pipe';

@Component({
  selector: 'app-days-forecast',
  imports: [DatePipe, WeatherDatePipe, WeatherConditionPipe],
  templateUrl: './days-forecast.html',
  styleUrl: './days-forecast.scss',
})
export class DaysForecast {
  public daysForecast = input.required<any[]>();
  public temperatureUnit = input.required<'C' | 'F'>();
}
