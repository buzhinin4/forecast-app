import { Pipe, PipeTransform } from '@angular/core';

const WEATHER_TYPE_MAP: { [key: string]: string } = {
  TYPE_UNSPECIFIED: $localize`:@@weatherUnspecified:Weather conditions unspecified`,
  CLEAR: $localize`:@@weatherClear:Clear`,
  MOSTLY_CLEAR: $localize`:@@weatherMostlyClear:Mostly clear`,
  PARTLY_CLOUDY: $localize`:@@weatherPartlyCloudy:Partly cloudy`,
  MOSTLY_CLOUDY: $localize`:@@weatherMostlyCloudy:Mostly cloudy`,
  CLOUDY: $localize`:@@weatherCloudy:Cloudy`,
  WINDY: $localize`:@@weatherWindy:Windy`,
  WIND_AND_RAIN: $localize`:@@weatherWindAndRain:Wind and rain`,

  LIGHT_RAIN_SHOWERS: $localize`:@@weatherLightRainShowers:Light rain showers`,
  CHANCE_OF_SHOWERS: $localize`:@@weatherChanceOfShowers:Chance of showers`,
  SCATTERED_SHOWERS: $localize`:@@weatherScatteredShowers:Scattered showers`,
  RAIN_SHOWERS: $localize`:@@weatherRainShowers:Rain showers`,
  HEAVY_RAIN_SHOWERS: $localize`:@@weatherHeavyRainShowers:Heavy rain showers`,

  LIGHT_TO_MODERATE_RAIN: $localize`:@@weatherLightToModerateRain:Light to moderate rain`,
  MODERATE_TO_HEAVY_RAIN: $localize`:@@weatherModerateToHeavyRain:Moderate to heavy rain`,
  RAIN: $localize`:@@weatherRain:Rain`,
  LIGHT_RAIN: $localize`:@@weatherLightRain:Light rain`,
  HEAVY_RAIN: $localize`:@@weatherHeavyRain:Heavy rain`,
  RAIN_PERIODICALLY_HEAVY: $localize`:@@weatherRainPeriodicallyHeavy:Periodically heavy rain`,

  LIGHT_SNOW_SHOWERS: $localize`:@@weatherLightSnowShowers:Light snow showers`,
  CHANCE_OF_SNOW_SHOWERS: $localize`:@@weatherChanceOfSnowShowers:Chance of snow showers`,
  SCATTERED_SNOW_SHOWERS: $localize`:@@weatherScatteredSnowShowers:Scattered snow showers`,
  SNOW_SHOWERS: $localize`:@@weatherSnowShowers:Snow showers`,
  HEAVY_SNOW_SHOWERS: $localize`:@@weatherHeavySnowShowers:Heavy snow showers`,

  LIGHT_TO_MODERATE_SNOW: $localize`:@@weatherLightToModerateSnow:Light to moderate snow`,
  MODERATE_TO_HEAVY_SNOW: $localize`:@@weatherModerateToHeavySnow:Moderate to heavy snow`,
  SNOW: $localize`:@@weatherSnow:Snow`,
  LIGHT_SNOW: $localize`:@@weatherLightSnow:Light snow`,
  HEAVY_SNOW: $localize`:@@weatherHeavySnow:Heavy snow`,
  SNOWSTORM: $localize`:@@weatherSnowstorm:Snowstorm`,
  SNOW_PERIODICALLY_HEAVY: $localize`:@@weatherSnowPeriodicallyHeavy:Periodically heavy snow`,
  HEAVY_SNOW_STORM: $localize`:@@weatherHeavySnowstorm:Heavy snowstorm`,
  BLOWING_SNOW: $localize`:@@weatherBlowingSnow:Blowing snow`,

  RAIN_AND_SNOW: $localize`:@@weatherRainAndSnow:Rain and snow`,
  HAIL: $localize`:@@weatherHail:Hail`,
  HAIL_SHOWERS: $localize`:@@weatherHailShowers:Hail showers`,

  THUNDERSTORM: $localize`:@@weatherThunderstorm:Thunderstorm`,
  THUNDERSHOWER: $localize`:@@weatherThundershower:Thundershower`,
  LIGHT_THUNDERSTORM_RAIN: $localize`:@@weatherLightThunderstormRain:Light thunderstorm rain`,
  SCATTERED_THUNDERSTORMS: $localize`:@@weatherScatteredThunderstorms:Scattered thunderstorms`,
  HEAVY_THUNDERSTORM: $localize`:@@weatherHeavyThunderstorm:Heavy thunderstorm`,
} as const;

@Pipe({
  name: 'weatherConditionPipe',
  standalone: true,
})
export class WeatherConditionPipe implements PipeTransform {
  transform(type: string | undefined | null): string {
    if (type && type in WEATHER_TYPE_MAP) {
      return WEATHER_TYPE_MAP[type];
    } else {
      return 'Unknown';
    }
  }
}
