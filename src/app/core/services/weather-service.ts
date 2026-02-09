import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UnitsOfMeasurementService } from './units-of-measurement-service';

@Injectable({
  providedIn: 'root',
})
export class WeatherService {
  private unitsOfMeasurementService = inject(UnitsOfMeasurementService);
  private http = inject(HttpClient);
  private readonly baseUrl = '/google-weather-api/v1';

  public getCurrentWeather(lat: number, lon: number): Observable<any> {
    const url = `${this.baseUrl}/currentConditions:lookup`;
    return this.http.get(url, {
      params: {
        'location.latitude': lat.toString(),
        'location.longitude': lon.toString(),
        unitsSystem: this.unitsOfMeasurementService.unitsOfMeasurement(),
      },
    });
  }

  public getHourlyForecast(lat: number, lon: number): Observable<any> {
    const url = `${this.baseUrl}/forecast/hours:lookup`;
    return this.http.get(url, {
      params: {
        'location.latitude': lat.toString(),
        'location.longitude': lon.toString(),
        unitsSystem: this.unitsOfMeasurementService.unitsOfMeasurement(),
      },
    });
  }

  public getForecast(lat: number, lon: number): Observable<any> {
    const url = `${this.baseUrl}/forecast/days:lookup`;
    return this.http.get(url, {
      params: {
        'location.latitude': lat.toString(),
        'location.longitude': lon.toString(),
        unitsSystem: this.unitsOfMeasurementService.unitsOfMeasurement(),
      },
    });
  }

  public getHistoryForecast(lat: number, lon: number): Observable<any> {
    const url = `${this.baseUrl}/history/hours:lookup`;
    return this.http.get(url, {
      params: {
        'location.latitude': lat.toString(),
        'location.longitude': lon.toString(),
        unitsSystem: this.unitsOfMeasurementService.unitsOfMeasurement(),
      },
    });
  }
}
