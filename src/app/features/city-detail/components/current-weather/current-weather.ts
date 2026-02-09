import { Component, input } from '@angular/core';
import { SvgIcon } from '@app/shared/components/svg-icon/svg-icon';
import { WeatherConditionPipe } from '@app/shared/pipes/weather-condition-pipe';
import { WeatherConditionRecommendationPipe } from '@shared/pipes/weather-condition-recomendation-pipe';

@Component({
  selector: 'app-current-weather',
  imports: [WeatherConditionPipe, SvgIcon, WeatherConditionRecommendationPipe],
  templateUrl: './current-weather.html',
  styleUrl: './current-weather.scss',
})
export class CurrentWeather {
  public currentWeather = input.required<any>();
  public temperatureUnit = input.required<'C' | 'F'>();

  get currentTemperature(): number {
    return this.currentWeather()?.temperature?.degrees || 0;
  }

  get feelsLikeTemperature(): number {
    return this.currentWeather()?.feelsLikeTemperature?.degrees || 0;
  }

  get weatherIcon(): string {
    return `${this.currentWeather()?.weatherCondition?.iconBaseUri}.png` || '';
  }

  get weatherCondition(): string {
    return this.currentWeather()?.weatherCondition?.type || '';
  }

  get humidity(): number {
    return this.currentWeather()?.relativeHumidity || 0;
  }

  get airPressure(): number {
    return this.currentWeather()?.airPressure?.meanSeaLevelMillibars || 0;
  }

  get windSpeed(): number {
    return this.currentWeather()?.wind?.speed?.value || 0;
  }

  get windDirection(): string {
    return this.currentWeather()?.wind?.direction?.degrees
      ? `${this.currentWeather().wind.direction.degrees}°`
      : '';
  }

  get visibility(): number {
    return this.currentWeather()?.visibility?.distance || 0;
  }

  get precipitation(): number {
    return this.currentWeather()?.precipitation?.qpf?.quantity || 0;
  }

  get uvIndex(): number {
    return this.currentWeather()?.uvIndex || 0;
  }
}
