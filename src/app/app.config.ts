import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { addKeyInterceptor } from './core/interceptors/add-key-interceptor';
import * as echarts from 'echarts/core';
import { LineChart } from 'echarts/charts';
import {
  GridComponent,
  TooltipComponent,
  VisualMapComponent,
  DatasetComponent,
  TitleComponent,
  LegendComponent,
  MarkLineComponent,
} from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';
import { provideEchartsCore } from 'ngx-echarts';

echarts.use([
  LineChart,
  GridComponent,
  CanvasRenderer,
  TooltipComponent,
  VisualMapComponent,
  DatasetComponent,
  TitleComponent,
  LegendComponent,
  MarkLineComponent,
]);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(withInterceptors([addKeyInterceptor])),
    provideEchartsCore({ echarts }),
  ],
};
