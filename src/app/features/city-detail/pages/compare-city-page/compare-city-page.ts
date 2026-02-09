import { Component, inject, Signal, signal } from '@angular/core';
import { Router } from '@angular/router';
import { StoreService } from '@app/core/services/store-service';
import { WeatherService } from '@app/core/services/weather-service';
import { CityCard } from '@app/shared/components/city-card/city-card';
import { Loading } from '@app/shared/components/loading/loading';
import { SvgIcon } from '@app/shared/components/svg-icon/svg-icon';
import { AddressLocation } from '@app/shared/models/places.type';
import { CurrentComparison } from '@city-detail/components/current-comparison/current-comparison';
import { HistoryComparison } from '@city-detail/components/history-comparison/history-comparison';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-compare-city-page',
  imports: [SvgIcon, Loading, CityCard, CurrentComparison, HistoryComparison],
  templateUrl: './compare-city-page.html',
  styleUrl: './compare-city-page.scss',
})
export class CompareCityPage {
  private router = inject(Router);
  private weatherService = inject(WeatherService);
  private storeService = inject(StoreService);

  public comparedCities: Signal<AddressLocation[]> = this.storeService.comparedCities;
  public currentWeather = signal<any[]>([]);
  public historyForecast = signal<any[][]>([]);
  public isLoading = signal<boolean>(true);

  ngOnInit() {
    this.loadWeatherData();
  }

  public loadWeatherData() {
    const cities = this.comparedCities();
    if (!cities || cities.length === 0) {
      this.isLoading.set(false);
      return;
    }

    const currentWeatherRequests = cities.map((city) =>
      this.weatherService.getCurrentWeather(city.lat, city.lng),
    );

    forkJoin(currentWeatherRequests).subscribe({
      next: (currentResults) => {
        this.currentWeather.set(currentResults);
        this.loadHistoryForecast();
      },
      error: (error) => {
        console.error('Error loading current weather:', error);
        this.isLoading.set(false);
      },
    });
  }

  public loadHistoryForecast() {
    const cities = this.comparedCities();

    const historyRequests = cities.map((city) =>
      this.weatherService.getHistoryForecast(city.lat, city.lng),
    );

    forkJoin(historyRequests).subscribe({
      next: (historyResults) => {
        const historyData = historyResults.map((res) => res.historyHours || []);
        this.historyForecast.set(historyData);
        this.isLoading.set(false);
      },
      error: (error) => {
        console.error('Error loading history forecast:', error);
        this.isLoading.set(false);
      },
    });
  }

  public goToCity(city: AddressLocation) {
    let { lat, lng, city: cityName, country } = city;
    this.router.navigate([`/city/detail/${lat}/${lng}/${cityName}/${country}`]);
  }

  public goBack() {
    this.router.navigate(['/dashboard']);
  }
}
