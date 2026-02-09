import { DatePipe } from '@angular/common';
import { Component, computed, inject, input, Signal } from '@angular/core';
import { UnitsOfMeasurementService } from '@app/core/services/units-of-measurement-service';
import { AddressLocation } from '@app/shared/models/places.type';
import { WeatherConditionPipe } from '@app/shared/pipes/weather-condition-pipe';
import { EChartsCoreOption } from 'echarts';
import { NgxEchartsDirective } from 'ngx-echarts';

@Component({
  selector: 'app-history-comparison',
  imports: [NgxEchartsDirective],
  providers: [WeatherConditionPipe, DatePipe],
  templateUrl: './history-comparison.html',
  styleUrl: './history-comparison.scss',
})
export class HistoryComparison {
  private unitsOfMeasurementService = inject(UnitsOfMeasurementService);
  private weatherConditionPipe = inject(WeatherConditionPipe);

  public historyForecast = input.required<any[][]>();
  public cities = input.required<AddressLocation[]>();

  public temperatureUnit: Signal<'C' | 'F'> = this.unitsOfMeasurementService.temperatureUnit;

  private getCssVar(varName: string): string {
    return getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
  }

  public option = computed<EChartsCoreOption>(() => {
    console.log(this.historyForecast());
    const allData = this.historyForecast();
    const cityNames = this.cities().map((e) => e.city);

    const colorGraph1 = this.getCssVar('--color-graph-1');
    const colorGraph2 = this.getCssVar('--color-graph-2');
    const colorGraph3 = this.getCssVar('--color-graph-3');
    const colorBgMain = this.getCssVar('--color-bg-main');
    const colorTextMain = this.getCssVar('--color-text-main');
    const colorBorder = this.getCssVar('--color-border');

    const colors = [colorGraph1, colorGraph2, colorGraph3];

    const xAxisData = allData[0]?.map((e: any) => e.interval.startTime) || [];

    return {
      legend: {
        bottom: 0,
        data: cityNames,
        textStyle: { color: colorTextMain, fontFamily: 'Roboto' },
        icon: 'circle',
      },
      tooltip: {
        trigger: 'axis',
        backgroundColor: `${colorBgMain}CC`,
        textStyle: { color: colorTextMain },
        borderColor: colorBorder,
        borderWidth: 1,
        formatter: (params: any) => {
          if (!params || !params.length) return '';
          const time =
            allData[0][params[0].dataIndex]?.displayDateTime?.hours ||
            new Date(params[0].axisValue).getHours();

          let html = `<div class="chart-tooltip">`;
          html += `<p class="chart-tooltip__time">${time}:00</p>`;
          html += `<div class="chart-tooltip__content">`;

          params.forEach((p: any, index: number) => {
            const item = allData[p.seriesIndex]?.[p.dataIndex];
            if (!item) return;

            const color = p.color;
            const cityName = cityNames[p.seriesIndex] || `City ${p.seriesIndex + 1}`;

            const conditionDescription = this.weatherConditionPipe.transform(
              item.weatherCondition.type,
            );

            html += `
              <div class="chart-tooltip__city">
                <h3 class="chart-tooltip__name" style="color: ${color}">${cityName}</h3>
                <div class="chart-tooltip__row">
                  <img src="${item.weatherCondition?.iconBaseUri || ''}.png" 
                       class="chart-tooltip__icon" 
                       alt="${conditionDescription}"/>
                  <h4 class="chart-tooltip__temp">${item.temperature?.degrees || 0}°${this.temperatureUnit()}</h4>
                </div>
                <p class="chart-tooltip__feels">Feels like: ${item.feelsLikeTemperature?.degrees || 0}°${this.temperatureUnit()}</p>
              </div>
            `;
          });

          html += `</div></div>`;
          return html;
        },
      },
      grid: {
        top: '10%',
        left: '5%',
        right: '5%',
        bottom: '15%',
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
          fontWeight: 400,
          fontSize: 12,
        },
        data: xAxisData,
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
      series: allData.map((dataset, index) => ({
        name: cityNames[index] || `Graph ${index + 1}`,
        data: dataset.map((e: any) => e.temperature?.degrees || 0),
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 8,
        itemStyle: {
          color: colors[index % colors.length],
        },
        lineStyle: {
          width: 3,
          color: colors[index % colors.length],
        },
      })),
    };
  });
}
