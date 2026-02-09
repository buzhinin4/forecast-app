import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'weatherDatePipe',
})
export class WeatherDatePipe implements PipeTransform {
  transform(value: any): Date | null {
    if (!value) return null;

    return new Date(
      value.year,
      value.month - 1,
      value.day,
      value.hours || 0,
      value.minutes || 0,
      value.seconds || 0,
    );
  }
}
