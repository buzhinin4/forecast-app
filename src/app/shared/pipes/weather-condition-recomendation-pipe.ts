import { Pipe, PipeTransform } from '@angular/core';

const WEATHER_RECOMMENDATION_MAP: { [key: string]: string } = {
  TYPE_UNSPECIFIED: $localize`:@@recommendationUnspecified:Weather conditions unspecified. Check local forecast before planning outdoor activities.`,
  CLEAR: $localize`:@@recommendationClear:Perfect weather for outdoor activities. Use sunscreen if spending extended time outside.`,
  MOSTLY_CLEAR: $localize`:@@recommendationMostlyClear:Great conditions for outdoor plans. Light jacket may be needed in the evening.`,
  PARTLY_CLOUDY: $localize`:@@recommendationPartlyCloudy:Good weather for outdoor activities. Clouds may provide natural sun protection.`,
  MOSTLY_CLOUDY: $localize`:@@recommendationMostlyCloudy:Suitable for most outdoor activities. Keep a light jacket handy as it may feel cooler.`,
  CLOUDY: $localize`:@@recommendationCloudy:Overcast conditions. Good for outdoor walks but limited sunlight exposure.`,
  WINDY: $localize`:@@recommendationWindy:Secure loose objects. Consider postponing activities involving small items or umbrellas.`,
  WIND_AND_RAIN: $localize`:@@recommendationWindAndRain:Avoid unnecessary travel. Use waterproof clothing and sturdy umbrella if going out.`,

  LIGHT_RAIN_SHOWERS: $localize`:@@recommendationLightRainShowers:Carry an umbrella or light raincoat. Outdoor activities possible with protection.`,
  CHANCE_OF_SHOWERS: $localize`:@@recommendationChanceOfShowers:Have rain gear available. Consider flexible indoor/outdoor plans.`,
  SCATTERED_SHOWERS: $localize`:@@recommendationScatteredShowers:Keep rain protection handy. Plan activities with shelter options nearby.`,
  RAIN_SHOWERS: $localize`:@@recommendationRainShowers:Use waterproof clothing. Consider indoor alternatives for important plans.`,
  HEAVY_RAIN_SHOWERS: $localize`:@@recommendationHeavyRainShowers:Postpone outdoor activities. If going out, wear full waterproof gear.`,

  LIGHT_TO_MODERATE_RAIN: $localize`:@@recommendationLightToModerateRain:Waterproof jacket recommended. Outdoor activities may require rescheduling.`,
  MODERATE_TO_HEAVY_RAIN: $localize`:@@recommendationModerateToHeavyRain:Avoid outdoor exposure. Use proper rain gear if travel is essential.`,
  RAIN: $localize`:@@recommendationRain:Carry umbrella and waterproof footwear. Limit time spent outdoors.`,
  LIGHT_RAIN: $localize`:@@recommendationLightRain:Light rain protection sufficient. Short outdoor activities acceptable.`,
  HEAVY_RAIN: $localize`:@@recommendationHeavyRain:Stay indoors if possible. If driving, reduce speed and increase following distance.`,
  RAIN_PERIODICALLY_HEAVY: $localize`:@@recommendationRainPeriodicallyHeavy:Be prepared for sudden downpours. Have emergency rain gear available.`,

  LIGHT_SNOW_SHOWERS: $localize`:@@recommendationLightSnowShowers:Wear warm, waterproof footwear. Roads may be slippery.`,
  CHANCE_OF_SNOW_SHOWERS: $localize`:@@recommendationChanceOfSnowShowers:Prepare for possible snow. Keep winter gear accessible.`,
  SCATTERED_SNOW_SHOWERS: $localize`:@@recommendationScatteredSnowShowers:Dress in layers. Allow extra travel time due to potential road conditions.`,
  SNOW_SHOWERS: $localize`:@@recommendationSnowShowers:Wear insulated, waterproof clothing. Use caution on sidewalks and roads.`,
  HEAVY_SNOW_SHOWERS: $localize`:@@recommendationHeavySnowShowers:Consider postponing travel. If going out, wear full winter protection.`,

  LIGHT_TO_MODERATE_SNOW: $localize`:@@recommendationLightToModerateSnow:Dress warmly and wear boots. Drive carefully, roads may be slick.`,
  MODERATE_TO_HEAVY_SNOW: $localize`:@@recommendationModerateToHeavySnow:Limit travel to essential trips. Use winter tires if driving.`,
  SNOW: $localize`:@@recommendationSnow:Wear winter coat, gloves, and hat. Allow extra time for commuting.`,
  LIGHT_SNOW: $localize`:@@recommendationLightSnow:Light winter clothing appropriate. Watch for slippery patches.`,
  HEAVY_SNOW: $localize`:@@recommendationHeavySnow:Stay indoors if possible. If shoveling, take frequent breaks.`,
  SNOWSTORM: $localize`:@@recommendationSnowstorm:Avoid all unnecessary travel. Stay indoors and keep emergency supplies ready.`,
  SNOW_PERIODICALLY_HEAVY: $localize`:@@recommendationSnowPeriodicallyHeavy:Be prepared for intense snow bursts. Have emergency kit available.`,
  HEAVY_SNOW_STORM: $localize`:@@recommendationHeavySnowstorm:Remain indoors. Follow local emergency advisories and warnings.`,
  BLOWING_SNOW: $localize`:@@recommendationBlowingSnow:Poor visibility expected. Avoid travel and protect exposed skin from wind chill.`,

  RAIN_AND_SNOW: $localize`:@@recommendationRainAndSnow:Wear waterproof, insulated clothing. Conditions may be particularly slippery.`,
  HAIL: $localize`:@@recommendationHail:Seek immediate shelter. Protect vehicles if possible. Avoid windows.`,
  HAIL_SHOWERS: $localize`:@@recommendationHailShowers:Stay indoors during hailstorms. Protect property from potential damage.`,

  THUNDERSTORM: $localize`:@@recommendationThunderstorm:Seek indoor shelter immediately. Avoid using electrical equipment and plumbing.`,
  THUNDERSHOWER: $localize`:@@recommendationThundershower:Postpone outdoor activities. Wait 30 minutes after last thunder before going outside.`,
  LIGHT_THUNDERSTORM_RAIN: $localize`:@@recommendationLightThunderstormRain:Stay alert for lightning. Have indoor alternatives ready.`,
  SCATTERED_THUNDERSTORMS: $localize`:@@recommendationScatteredThunderstorms:Monitor weather alerts. Be prepared to seek shelter quickly.`,
  HEAVY_THUNDERSTORM: $localize`:@@recommendationHeavyThunderstorm:Stay in a sturdy building. Avoid contact with conductive surfaces.`,
} as const;

@Pipe({
  name: 'weatherConditionRecommendationPipe',
})
export class WeatherConditionRecommendationPipe implements PipeTransform {
  transform(type: string | undefined | null): string {
    if (type && type in WEATHER_RECOMMENDATION_MAP) {
      return WEATHER_RECOMMENDATION_MAP[type];
    } else {
      return 'Unknown';
    }
  }
}
