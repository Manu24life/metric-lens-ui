import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-analysis',
  imports: [RouterLink],
  templateUrl: './analysis.html',
  styleUrl: './analysis.css',
})
export class Analysis {
  protected readonly initialQuestion =
    'Come sono andate le vendite nel 2018?\nMostra il trend mensile e le categorie principali.';

  protected readonly suggestions = [
    'Andamento delle vendite',
    'Conversione del funnel',
    'Puntualità delle consegne',
  ];

  protected readonly previews = [
    {
      category: 'Performance',
      reportLink: '/report',
      title: 'Il ritmo delle vendite',
      description: 'Volumi, valore degli ordini e categorie.',
    },
    {
      category: 'Marketing Funnel',
      reportLink: '/report',
      reportFragment: 'funnel',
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
