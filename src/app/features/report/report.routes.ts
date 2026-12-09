import { Route } from '@angular/router';

import { WORKSPACE_SECTIONS } from '@core/navigation/workspace-links';

export const reportRoute: Route = {
  path: WORKSPACE_SECTIONS.report.path,
  loadComponent: () => import('./report').then((module) => module.Report),
  title: 'Lumia · Il ritmo delle vendite',
  data: { section: WORKSPACE_SECTIONS.report.label },
};
