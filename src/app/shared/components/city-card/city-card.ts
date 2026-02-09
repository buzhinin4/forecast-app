import { Component, inject, input, Signal, signal } from '@angular/core';
import { UnitsOfMeasurementService } from '@app/core/services/units-of-measurement-service';
import { WeatherService } from '@app/core/services/weather-service';
import { AddressLocation } from '@app/shared/models/places.type';
import { Loading } from '@app/shared/components/loading/loading';
import { StoreService } from '@app/core/services/store-service';
import { SvgIcon } from '@app/shared/components/svg-icon/svg-icon';
import { WeatherConditionPipe } from '@app/shared/pipes/weather-condition-pipe';

@Component({
  selector: 'app-city-card',
  imports: [WeatherConditionPipe, Loading, SvgIcon],
  templateUrl: './city-card.html',
  styleUrl: './city-card.scss',
})
export class CityCard {
  private weatherService = inject(WeatherService);
  private unitsOfMeasurementService = inject(UnitsOfMeasurementService);
  private storeService = inject(StoreService);

  public city = input.required<AddressLocation>();
  public type = input<'favorite' | 'popular' | 'compare' | 'origin'>('origin');

  public temperatureUnit: Signal<'C' | 'F'> = this.unitsOfMeasurementService.temperatureUnit;
  public currentWeather = signal<any>('');

  ngOnInit() {
    this.loadWeatherData();
  }

  get currentTemperature(): number {
    return this.currentWeather()?.temperature?.degrees || 0;
  }

  get feelsLikeTemperature(): number {
    return this.currentWeather()?.feelsLikeTemperature?.degrees || 0;
  }

  get weatherIcon(): string {
    return `${this.currentWeather()?.weatherCondition?.iconBaseUri}.png` || '';
  }

  get minTemperature(): string {
    return this.currentWeather()?.currentConditionsHistory?.minTemperature?.degrees || 0;
  }

  get maxTemperature(): string {
    return this.currentWeather()?.currentConditionsHistory?.maxTemperature?.degrees || 0;
  }

  get weatherCondition(): string {
    return this.currentWeather()?.weatherCondition?.type || '';
  }

  public loadWeatherData() {
    this.weatherService.getCurrentWeather(this.city().lat, this.city().lng).subscribe({
      next: (res) => {
        this.currentWeather.set(res);
      },
      error: (error) => {
        console.error('Error loading current weather:', error);
      },
    });
  }

  public toggleFavorite(city: AddressLocation, event: MouseEvent) {
    event.stopPropagation();
    this.storeService.toggleFavoriteCity(city);
  }

  public togglePopular(city: AddressLocation, event: MouseEvent) {
    event.stopPropagation();
    this.storeService.togglePopularCity(city);
  }

  public toggleCompare(city: AddressLocation, event: MouseEvent) {
    event.stopPropagation();
    this.storeService.deleteComparisonCity(city);
  }
}
