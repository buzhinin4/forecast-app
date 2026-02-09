import { Component, inject, Signal, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CitiesService } from '@app/core/services/cities-service';
import { StoreService } from '@app/core/services/store-service';
import { Loading } from '@app/shared/components/loading/loading';
import { SvgIcon } from '@app/shared/components/svg-icon/svg-icon';
import { AddressLocation, PlacePrediction } from '@app/shared/models/places.type';
import {
  catchError,
  debounceTime,
  distinctUntilChanged,
  of,
  Subject,
  switchMap,
  takeUntil,
  tap,
} from 'rxjs';

@Component({
  selector: 'app-search-cities',
  imports: [ReactiveFormsModule, Loading, SvgIcon],
  templateUrl: './search-cities.html',
  styleUrl: './search-cities.scss',
})
export class SearchCities {
  private citiesService = inject(CitiesService);
  private storeService = inject(StoreService);
  private router = inject(Router);

  private destroy$ = new Subject<void>();
  public searchControl = new FormControl('');
  public suggestions: PlacePrediction[] = [];
  public showNoResults: boolean = false;
  public isLoading: boolean = false;
  public errorMessage: string = '';

  public isShowHistory = signal<boolean>(false);
  public history: Signal<AddressLocation[]> = this.storeService.searchHistory;

  ngOnInit() {
    this.setupSearch();
  }

  private setupSearch() {
    this.searchControl.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        tap(() => {
          this.isShowHistory.set(false);
          this.errorMessage = '';
          this.showNoResults = false;
        }),
        switchMap((value) => {
          const trimmedValue = value?.trim() || '';

          if (trimmedValue.length > 2) {
            this.isLoading = true;

            return this.citiesService.getSuggestions(trimmedValue).pipe(
              catchError((error) => {
                console.error(error);
                this.handleError(error);
                return of({ predictions: [] });
              }),
            );
          } else {
            this.isLoading = false;
            this.resetSuggestions();
            return of({ predictions: [] });
          }
        }),
        takeUntil(this.destroy$),
      )
      .subscribe({
        next: (response) => {
          this.suggestions = response.predictions || [];

          const currentValue = this.searchControl.value?.trim() || '';
          if (currentValue.length > 2) {
            this.showNoResults = this.suggestions.length === 0;
          } else {
            this.showNoResults = false;
          }

          this.isLoading = false;
        },
        error: (err) => {
          console.error(err);
          this.handleError(err);
          this.isLoading = false;
        },
      });
  }

  private handleError(error: any) {
    if (error.status === 0) {
      this.errorMessage = 'Network error. Check your internet connection.';
    } else {
      this.errorMessage = 'An error occurred while searching.';
    }

    this.isLoading = false;
    this.suggestions = [];
  }

  private resetSuggestions() {
    this.suggestions = [];
    this.showNoResults = false;
    this.isLoading = false;
    this.errorMessage = '';
  }

  public selectCity(prediction: PlacePrediction) {
    this.citiesService
      .getPlaceDetails(prediction.place_id)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res) => {
          let lat = res.result.geometry.location.lat;
          let lng = res.result.geometry.location.lng;
          let city = prediction.structured_formatting.main_text;
          let country = prediction.structured_formatting.secondary_text;
          this.router.navigate([`/city/detail/${lat}/${lng}/${city}/${country}`]);
        },
        error: (err) => {
          console.error('Error getting place details:', err);
        },
      });
  }

  public toggleHistory() {
    if (!this.isShowHistory()) {
      this.searchControl.setValue('', { emitEvent: false });
      this.resetSuggestions();
    }
    this.isShowHistory.update((r) => !r);
  }

  public goToCity(city: AddressLocation) {
    let { lat, lng, city: cityName, country } = city;
    this.router.navigate([`/city/detail/${lat}/${lng}/${cityName}/${country}`]);
  }

  public clearHistory() {
    this.storeService.clearHistory();
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
