import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css', './app-responsive.css'],
})
export class App {
  protected readonly initialQuestion =
    'Come sono andate le vendite nel 2018?\nMostra il trend mensile e le categorie principali.';

  protected readonly navigation = [
    { label: 'Nuova analisi', icon: 'sparkles', current: true },
    { label: 'I miei report', icon: 'report', current: false },
    { label: 'Origini dati', icon: 'sliders', current: false },
    { label: 'Indicatori', icon: 'chart', current: false },
  ];

  protected readonly suggestions = [
    'Andamento delle vendite',
    'Conversione del funnel',
    'Puntualità delle consegne',
  ];

  protected readonly previews = [
    {
      category: 'Performance',
      title: 'Il ritmo delle vendite',
      description: 'Volumi, valore degli ordini e categorie.',
    },
    {
      category: 'Marketing Funnel',
      title: 'Dal contatto al contratto',
      description: 'Lead, conversioni e canali di acquisizione.',
    },
    {
      category: 'Customer Experience',
      title: 'Ogni consegna conta',
      description: 'Puntualità e andamento delle consegne.',
    },
  ];
}
