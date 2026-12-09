import { Route } from '@angular/router';

import { WORKSPACE_SECTIONS } from '@core/navigation/workspace-links';

export const analysisRoute: Route = {
  path: WORKSPACE_SECTIONS.analysis.path,
  loadComponent: () => import('./analysis').then((module) => module.Analysis),
  title: 'Lumia · Nuova analisi',
  data: { section: WORKSPACE_SECTIONS.analysis.label },
};
