import { Component, inject, Signal } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LocalizeService } from '@app/core/services/localize-service';
import { StoreService } from '@app/core/services/store-service';
import { ThemeService } from '@app/core/services/theme-service';
import { UnitsOfMeasurementService } from '@app/core/services/units-of-measurement-service';
import { SvgIcon } from '@app/shared/components/svg-icon/svg-icon';
import { AddressLocation } from '@app/shared/models/places.type';

@Component({
  selector: 'app-settings-page',
  imports: [ReactiveFormsModule, SvgIcon],
  templateUrl: './settings-page.html',
  styleUrl: './settings-page.scss',
})
export class SettingsPage {
  private router = inject(Router);
  private themeService = inject(ThemeService);
  private unitsOfMeasurementService = inject(UnitsOfMeasurementService);
  private localizeService = inject(LocalizeService);
  private storeService = inject(StoreService);

  public themeSignal = this.themeService.themeSignal;
  public temperatureUnit = this.unitsOfMeasurementService.temperatureUnit;
  public localization = this.localizeService.localization;
  public favoritesCities: Signal<AddressLocation[]> = this.storeService.favoriteCities;
  public defaultCity: Signal<AddressLocation | ''> = this.storeService.defaultCity;
  public cityControl = new FormControl(this.defaultCity());

  ngOnInit() {
    this.cityControl.valueChanges.subscribe((selectedCity) => {
      this.storeService.setDefaultCity(selectedCity || '');
    });
  }

  public toggleUnitsOfMeasurement() {
    this.unitsOfMeasurementService.toggleUnitsOfMeasurement();
  }

  public toggleTheme() {
    this.themeService.toggleTheme();
  }

  public toggleLocalization() {
    this.localizeService.toggleLocalization();
  }

  public compareCities(c1: AddressLocation, c2: AddressLocation): boolean {
    return c1.lat === c2.lat && c1.lng === c2.lng;
  }

  public goBack() {
    this.router.navigate(['/dashboard']);
  }

  public logOut() {
    this.router.navigate(['/auth/login']);
  }
}
