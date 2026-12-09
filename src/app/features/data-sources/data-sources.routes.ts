import { Route } from '@angular/router';

import { WORKSPACE_SECTIONS } from '@core/navigation/workspace-links';

export const dataSourcesRoute: Route = {
  path: WORKSPACE_SECTIONS.dataSources.path,
  loadComponent: () => import('./data-sources').then((module) => module.DataSources),
  title: 'Lumia · Origini dati',
  data: { section: WORKSPACE_SECTIONS.dataSources.label },
};
