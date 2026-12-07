import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./analysis').then((module) => module.Analysis),
    title: 'Lumia · Nuova analisi',
    data: { section: 'Nuova analisi' },
  },
  {
    path: 'report',
    loadComponent: () => import('./report').then((module) => module.Report),
    title: 'Lumia · Il ritmo delle vendite',
    data: { section: 'I miei report' },
  },
  {
    path: 'origini-dati',
    loadComponent: () => import('./data-sources').then((module) => module.DataSources),
    title: 'Lumia · Origini dati',
    data: { section: 'Origini dati' },
  },
  { path: '**', redirectTo: '' },
];
