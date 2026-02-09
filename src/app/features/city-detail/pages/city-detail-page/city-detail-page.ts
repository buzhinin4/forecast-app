import { Component, computed, inject, input, Signal, signal, WritableSignal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '@app/core/services/auth-service';
import { WeatherService } from '@app/core/services/weather-service';
import { SvgIcon } from '@app/shared/components/svg-icon/svg-icon';
import { HourlyForecast } from '@city-detail/components/hourly-forecast/hourly-forecast';
import { DaysForecast } from '@city-detail/components/days-forecast/days-forecast';
import { CurrentWeather } from '@city-detail/components/current-weather/current-weather';
import { HistoryForecast } from '@city-detail/components/history-forecast/history-forecast';
import { Loading } from '@app/shared/components/loading/loading';
import { UnitsOfMeasurementService } from '@app/core/services/units-of-measurement-service';
import { StoreService } from '@app/core/services/store-service';
import { AddressLocation } from '@app/shared/models/places.type';

@Component({
  selector: 'app-city-detail-page',
  imports: [CurrentWeather, HourlyForecast, DaysForecast, HistoryForecast, Loading, SvgIcon],
  templateUrl: './city-detail-page.html',
  styleUrl: './city-detail-page.scss',
})
export class CityDetailPage {
  private router = inject(Router);
  private weatherService = inject(WeatherService);
  private authService = inject(AuthService);
  private unitsOfMeasurementService = inject(UnitsOfMeasurementService);
  private storeService = inject(StoreService);

  public lat = input.required({ transform: (v: string) => +v });
  public lng = input.required({ alias: 'lon', transform: (v: string) => +v });
  public city = input.required<string>();
  public country = input<string>('');

  public address = computed<AddressLocation>(() => ({
    lat: this.lat(),
    lng: this.lng(),
    city: this.city(),
    country: this.country(),
  }));

  public currentWeather = signal<any>('');
  public daysForecast = signal<any[]>([]);
  public hourlyForecast = signal<any[]>([]);
  public historyForecast = signal<any[]>([]);

  public temperatureUnit: Signal<'C' | 'F'> = this.unitsOfMeasurementService.temperatureUnit;

  public isAdmin: Signal<boolean> = this.authService.isAdmin;

  public isComparisonCity = computed<boolean>(() =>
    this.storeService
      .comparedCities()
      .some((city) => JSON.stringify(city) === JSON.stringify(this.address())),
  );

  public isFavorite = computed<boolean>(() =>
    this.storeService
      .favoriteCities()
      .some((city) => JSON.stringify(city) === JSON.stringify(this.address())),
  );

  public isPin = computed<boolean>(() =>
    this.storeService
      .popularCities()
      .some((city) => JSON.stringify(city) === JSON.stringify(this.address())),
  );

  ngOnInit() {
    this.storeService.addSearchHistory(this.address());
    this.loadWeatherData();
  }

  public loadWeatherData() {
    this.weatherService.getCurrentWeather(this.lat(), this.lng()).subscribe({
      next: (res) => {
        this.currentWeather.set(res);
        this.loadHourlyForecast();
        this.loadDaysForecast();
        this.loadHistoryForecast();
      },
      error: (error) => {
        console.error('Error loading current weather:', error);
        if (error.status === 400) {
          this.router.navigate(['/404']);
        }
      },
    });
  }

  public loadHourlyForecast() {
    this.weatherService.getHourlyForecast(this.lat(), this.lng()).subscribe({
      next: (res) => {
        this.hourlyForecast.set(res.forecastHours || []);
      },
      error: (error) => {
        console.error('Error loading hourly forecast:', error);
      },
    });
  }

  public loadDaysForecast() {
    this.weatherService.getForecast(this.lat(), this.lng()).subscribe({
      next: (res) => {
        this.daysForecast.set(res.forecastDays || []);
      },
      error: (err) => console.error('Error loading days forecast:', err),
    });
  }

  public loadHistoryForecast() {
    this.weatherService.getHistoryForecast(this.lat(), this.lng()).subscribe({
      next: (res) => {
        this.historyForecast.set(res.historyHours || []);
      },
      error: (error) => {
        console.error('Error loading history forecast:', error);
      },
    });
  }

  public toggleComparisonCity() {
    if (this.isComparisonCity()) {
      this.storeService.deleteComparisonCity(this.address());
    } else {
      this.storeService.addComparisonCity(this.address());
    }
  }

  public toggleFavorite() {
    this.storeService.toggleFavoriteCity(this.address());
  }

  public togglePopular() {
    this.storeService.togglePopularCity(this.address());
  }

  public goBack() {
    this.router.navigate(['/dashboard']);
  }
}
