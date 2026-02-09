import { Component, computed, inject, input, Signal } from '@angular/core';
import { UnitsOfMeasurementService } from '@app/core/services/units-of-measurement-service';
import { AddressLocation } from '@app/shared/models/places.type';
import { WeatherConditionPipe } from '@shared/pipes/weather-condition-pipe';

@Component({
  selector: 'app-current-comparison',
  imports: [WeatherConditionPipe],
  templateUrl: './current-comparison.html',
  styleUrl: './current-comparison.scss',
})
export class CurrentComparison {
  private unitsOfMeasurementService = inject(UnitsOfMeasurementService);

  public currentWeather = input.required<any[]>();
  public cities = input.required<AddressLocation[]>();

  public temperatureUnit: Signal<'C' | 'F'> = this.unitsOfMeasurementService.temperatureUnit;

  public mappedWeather = computed(() => {
    return this.currentWeather().map((e) => ({
      currentTemperature: e?.temperature?.degrees || 0,
      feelsLikeTemperature: e?.feelsLikeTemperature?.degrees || 0,
      weatherCondition: e?.weatherCondition?.type || '',
      humidity: e?.relativeHumidity || 0,
      airPressure: e?.airPressure?.meanSeaLevelMillibars || 0,
      windSpeed: e?.wind?.speed?.value || 0,
      windDirection: e?.wind?.direction?.degrees ? `${e.wind.direction.degrees}°` : '',
      visibility: e?.visibility?.distance || 0,
      precipitation: e?.precipitation?.qpf?.quantity || 0,
      uvIndex: e?.uvIndex || 0,
    }));
  });
}
