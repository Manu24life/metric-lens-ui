import { Routes } from '@angular/router';

import { analysisRoute } from '@features/analysis/analysis.routes';
import { dataSourcesRoute } from '@features/data-sources/data-sources.routes';
import { reportRoute } from '@features/report/report.routes';

export const routes: Routes = [
  analysisRoute,
  reportRoute,
  dataSourcesRoute,
  { path: '**', redirectTo: '' },
];
