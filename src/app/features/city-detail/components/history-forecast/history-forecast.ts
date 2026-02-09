import { Component, computed, inject, input, Signal } from '@angular/core';
import { UnitsOfMeasurementService } from '@app/core/services/units-of-measurement-service';
import { WeatherConditionPipe } from '@app/shared/pipes/weather-condition-pipe';
import { EChartsCoreOption, graphic } from 'echarts';
import { NgxEchartsDirective } from 'ngx-echarts';

@Component({
  selector: 'app-history-forecast',
  imports: [NgxEchartsDirective],
  providers: [WeatherConditionPipe],
  templateUrl: './history-forecast.html',
  styleUrl: './history-forecast.scss',
})
export class HistoryForecast {
  private unitsOfMeasurementService = inject(UnitsOfMeasurementService);
  private weatherConditionPipe = inject(WeatherConditionPipe);

  public historyForecast = input.required<any[]>();

  public temperatureUnit: Signal<'C' | 'F'> = this.unitsOfMeasurementService.temperatureUnit;

  private getCssVar(varName: string): string {
    return getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
  }

  public option = computed<EChartsCoreOption>(() => {
    const data = this.historyForecast();

    const colorGraph = this.getCssVar('--color-graph-1');
    const colorBgMain = this.getCssVar('--color-bg-main');
    const colorTextMain = this.getCssVar('--color-text-main');
    const colorBorder = this.getCssVar('--color-border');

    return {
      tooltip: {
        trigger: 'axis',
        backgroundColor: `${colorBgMain}CC`,
        textStyle: { color: colorTextMain },
        formatter: (params: any) => {
          const item = data[params[0].dataIndex];
          const conditionDescription = this.weatherConditionPipe.transform(
            item.weatherCondition.type,
          );

          return `
    <div class="chart-tooltip">
      <p class="chart-tooltip__time">${item.displayDateTime.hours}:00</p>
      <div class="chart-tooltip__row">
        <img src="${item.weatherCondition.iconBaseUri}.png" class="chart-tooltip__icon" />
        <h4 class="chart-tooltip__temp">${item.temperature.degrees}°${this.temperatureUnit()}</h4>
      </div>
      <p class="chart-tooltip__feels">
        Felt like: ${item.feelsLikeTemperature.degrees}°</p>
    </div>
  `;
        },
      },
      grid: {
        top: '10%',
        left: '5%',
        right: '5%',
        bottom: '10%',
        containLabel: true,
      },
      xAxis: {
        type: 'category',
        name: $localize`:@@timeAxisLabel:Time (hours)`,
        nameLocation: 'middle',
        nameGap: 30,
        nameTextStyle: {
          color: colorTextMain,
          fontFamily: 'Roboto',
          fontSize: 12,
          fontWeight: 400,
        },
        data: data.map((e: any) => e.interval.startTime),
        axisLabel: {
          formatter: (value: string) => {
            const date = new Date(value);
            return `${date.getHours()}:00`;
          },
          fontFamily: 'Roboto',
          fontWeight: 300,
          fontSize: 12,
          color: colorTextMain,
        },
        axisLine: { show: false },
        axisTick: { show: false },
      },
      yAxis: {
        type: 'value',
        name: $localize`:@@temperatureAxisLabel:Temperature (°${this.temperatureUnit()})`,
        nameLocation: 'end',
        nameGap: 30,
        nameTextStyle: {
          color: colorTextMain,
          fontFamily: 'Roboto',
          fontWeight: 400,
          fontSize: 12,
        },
        axisLabel: {
          formatter: `{value}°${this.temperatureUnit()}`,
          fontFamily: 'Roboto',
          fontWeight: 300,
          fontSize: 12,
          color: colorTextMain,
        },
        splitLine: {
          lineStyle: {
            type: 'dashed',
            color: colorBorder,
            opacity: 0.3,
          },
        },
      },
      series: [
        {
          name: 'Temperature',
          data: data.map((e: any) => e.temperature.degrees),
          type: 'line',
          smooth: true,
          symbol: 'circle',
          symbolSize: 8,
          itemStyle: {
            color: colorGraph,
          },
          lineStyle: {
            width: 3,
            color: colorGraph,
          },
        },
      ],
    };
  });
}
