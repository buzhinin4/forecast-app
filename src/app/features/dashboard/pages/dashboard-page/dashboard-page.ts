import { Component, computed, inject, signal, Signal, WritableSignal } from '@angular/core';
import { SearchCities } from '../../components/search-cities/search-cities';
import { SvgIcon } from '@app/shared/components/svg-icon/svg-icon';
import { AuthService } from '@app/core/services/auth-service';
import { DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import { StoreService } from '@app/core/services/store-service';
import { AddressLocation } from '@app/shared/models/places.type';
import { CityCard } from '@app/shared/components/city-card/city-card';

@Component({
  selector: 'app-dashboard-page',
  imports: [CityCard, SearchCities, SvgIcon, DatePipe],
  templateUrl: './dashboard-page.html',
  styleUrl: './dashboard-page.scss',
})
export class DashboardPage {
  private authService = inject(AuthService);
  private storeService = inject(StoreService);
  private router = inject(Router);

  public authUser = this.authService.authUser();
  public currentDate: Date = new Date();
  public favoriteCities: Signal<AddressLocation[]> = this.storeService.favoriteCities;
  public popularCities: Signal<AddressLocation[]> = this.storeService.popularCities;
  public isAdmin: Signal<boolean> = this.authService.isAdmin;

  public countries = computed<string[]>(() => {
    const allCities = [...this.favoriteCities(), ...this.popularCities()];

    const countriesSet = new Set(allCities.map((city) => city.country));

    return Array.from(countriesSet).filter((item) => item !== this.countryFilter());
  });
  public countryFilter = signal<string>('');
  public sortedFavoriteCities = computed(() => {
    if (this.countryFilter()) {
      return [...this.favoriteCities()].filter((city) => city.country === this.countryFilter());
    } else {
      return [...this.favoriteCities()];
    }
  });
  public sortedPopularCities = computed(() => {
    if (this.countryFilter()) {
      return [...this.popularCities()].filter((city) => city.country === this.countryFilter());
    } else {
      return [...this.popularCities()];
    }
  });

  public selectCountry(country: string) {
    this.countryFilter.set(country);
  }

  public goToCompare(): void {
    this.router.navigate(['/city/compare']);
  }

  public goToSettings(): void {
    this.router.navigate(['/settings']);
  }

  public goToCity(city: AddressLocation) {
    let { lat, lng, city: cityName, country } = city;
    this.router.navigate([`/city/detail/${lat}/${lng}/${cityName}/${country}`]);
  }
}
