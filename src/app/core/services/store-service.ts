import { Injectable, signal } from '@angular/core';
import { AddressLocation } from '@app/shared/models/places.type';

@Injectable({
  providedIn: 'root',
})
export class StoreService {
  private _defaultCity = signal<AddressLocation | ''>(this.loadDefaultCity());
  public readonly defaultCity = this._defaultCity.asReadonly();
  private _favoriteCities = signal<AddressLocation[]>(this.loadFavoriteCities());
  public readonly favoriteCities = this._favoriteCities.asReadonly();
  private _comparedCities = signal<AddressLocation[]>(this.loadComparedCities());
  public readonly comparedCities = this._comparedCities.asReadonly();
  private _searchHistory = signal<AddressLocation[]>(this.loadSearchHistory());
  public readonly searchHistory = this._searchHistory.asReadonly();
  private _popularCities = signal<AddressLocation[]>(this.loadPopularCities());
  public readonly popularCities = this._popularCities.asReadonly();

  private loadDefaultCity(): AddressLocation | '' {
    const json = localStorage.getItem('defaultCity');
    try {
      return json ? JSON.parse(json) : '';
    } catch {
      return '';
    }
  }

  public setDefaultCity(newDefaultCity: AddressLocation | ''): void {
    this._defaultCity.set(newDefaultCity);
    const jsonData = JSON.stringify(newDefaultCity);
    localStorage.setItem('defaultCity', jsonData);
  }

  private loadFavoriteCities(): AddressLocation[] {
    const json = localStorage.getItem('favoriteCities');
    try {
      return json ? JSON.parse(json) : [];
    } catch {
      return [];
    }
  }

  public toggleFavoriteCity(city: AddressLocation): void {
    if (this._favoriteCities().includes(city)) {
      this._favoriteCities.update((current) =>
        current.filter((item) => item.lat !== city.lat && item.lng !== city.lng),
      );
      const jsonData = JSON.stringify(this._favoriteCities());
      localStorage.setItem('favoriteCities', jsonData);
    } else {
      this._favoriteCities.update((current) => [city, ...current]);
      const jsonData = JSON.stringify(this._favoriteCities());
      localStorage.setItem('favoriteCities', jsonData);
    }
  }

  private loadComparedCities(): AddressLocation[] {
    const json = localStorage.getItem('comparedCities');
    try {
      return json ? JSON.parse(json) : [];
    } catch {
      return [];
    }
  }

  public addComparisonCity(city: AddressLocation): void {
    this._comparedCities.update((current) => {
      if (current.length === 3) {
        return [city, ...current.slice(0, 2)];
      } else {
        return [city, ...current];
      }
    });
    const jsonData = JSON.stringify(this._comparedCities());
    localStorage.setItem('comparedCities', jsonData);
  }

  public deleteComparisonCity(city: AddressLocation): void {
    this._comparedCities.update((current) =>
      current.filter((item) => item.lat !== city.lat && item.lng !== city.lng),
    );
    const jsonData = JSON.stringify(this._comparedCities());
    localStorage.setItem('comparedCities', jsonData);
  }

  private loadSearchHistory(): AddressLocation[] {
    const json = localStorage.getItem('searchHistory');
    try {
      return json ? JSON.parse(json) : [];
    } catch {
      return [];
    }
  }

  public addSearchHistory(city: AddressLocation): void {
    this._searchHistory.update((current) => {
      let isExist = current.some((e) => JSON.stringify(e) === JSON.stringify(city));
      if (isExist) {
        return current;
      } else if (current.length === 10) {
        return [city, ...current.slice(0, 9)];
      } else {
        return [city, ...current];
      }
    });
    const jsonData = JSON.stringify(this._searchHistory());
    localStorage.setItem('searchHistory', jsonData);
  }

  public clearHistory() {
    this._searchHistory.set([]);
    const jsonData = JSON.stringify(this._searchHistory());
    localStorage.setItem('searchHistory', jsonData);
  }

  private loadPopularCities(): AddressLocation[] {
    const json = localStorage.getItem('popularCities');
    try {
      return json ? JSON.parse(json) : [];
    } catch {
      return [];
    }
  }

  public togglePopularCity(city: AddressLocation): void {
    if (this._popularCities().includes(city)) {
      this._popularCities.update((current) =>
        current.filter((item) => item.lat !== city.lat && item.lng !== city.lng),
      );
      const jsonData = JSON.stringify(this._popularCities());
      localStorage.setItem('popularCities', jsonData);
    } else {
      this._popularCities.update((current) => [city, ...current]);
      const jsonData = JSON.stringify(this._popularCities());
      localStorage.setItem('popularCities', jsonData);
    }
  }
}
