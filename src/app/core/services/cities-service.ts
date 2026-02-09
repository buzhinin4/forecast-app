import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { PlaceDetails, PlacePrediction } from '@app/shared/models/places.type';
import { LocalizeService } from './localize-service';

@Injectable({
  providedIn: 'root',
})
export class CitiesService {
  private localizeService = inject(LocalizeService);
  private http = inject(HttpClient);
  private readonly API_URL = '/google-maps-api/maps/api/place';

  public getSuggestions(input: string) {
    const encodedInput = encodeURIComponent(input);
    const params = new HttpParams()
      .set('input', encodedInput)
      .set('types', '(cities)')
      .set('language', this.localizeService.localization());

    return this.http.get<{ predictions: PlacePrediction[] }>(`${this.API_URL}/autocomplete/json`, {
      params,
    });
  }

  public getPlaceDetails(placeId: string) {
    const params = new HttpParams()
      .set('place_id', placeId)
      .set('fields', 'geometry,formatted_address')
      .set('language', this.localizeService.localization());

    return this.http.get<PlaceDetails>(`${this.API_URL}/details/json`, { params });
  }
}
