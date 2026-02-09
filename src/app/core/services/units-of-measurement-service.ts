import { computed, Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class UnitsOfMeasurementService {
  private _unitsOfMeasurement = signal<'METRIC' | 'IMPERIAL'>(this.loadUnitsOfMeasurement());
  public readonly unitsOfMeasurement = this._unitsOfMeasurement.asReadonly();

  public temperatureUnit = computed<'C' | 'F'>(() =>
    this._unitsOfMeasurement() === 'METRIC' ? 'C' : 'F',
  );

  private loadUnitsOfMeasurement(): 'METRIC' | 'IMPERIAL' {
    const json = localStorage.getItem('theme');
    try {
      return json ? JSON.parse(json) : 'METRIC';
    } catch {
      return 'METRIC';
    }
  }

  public toggleUnitsOfMeasurement(): void {
    this._unitsOfMeasurement.update((current) => {
      let newUnitsOfMeasurement: 'METRIC' | 'IMPERIAL' =
        current === 'METRIC' ? 'IMPERIAL' : 'METRIC';

      localStorage.setItem('unitsOfMeasurement', newUnitsOfMeasurement);
      return newUnitsOfMeasurement;
    });
  }
}
