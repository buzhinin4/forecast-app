export type PlacePrediction = {
  description: string;
  place_id: string;
  structured_formatting: Address;
};

export type Address = {
  main_text: string;
  secondary_text: string;
};

export type PlaceDetails = {
  result: Result;
};

export type Result = {
  geometry: Geometry;
};

export type Geometry = {
  location: Location;
};

export type Location = {
  lat: number;
  lng: number;
};

export type AddressLocation = {
  lat: number;
  lng: number;
  city: string;
  country: string;
};
