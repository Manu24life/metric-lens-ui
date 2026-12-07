import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-data-sources',
  imports: [RouterLink],
  templateUrl: './data-sources.html',
  styleUrl: './data-sources.css',
})
export class DataSources {
  protected readonly sources = [
    {
      name: 'Brazilian E-Commerce',
      description: 'Ordini, articoli, clienti e venditori. La base per osservare vendite e qualità del servizio.',
    },
    {
      name: 'Marketing Funnel',
      description: "Lead e opportunità commerciali dei venditori. Una prospettiva sull'acquisizione B2B.",
    },
  ];

  protected readonly preparation = [
    { title: 'File CSV', detail: 'Dati di origine' },
    { title: 'Pulizia e controlli', detail: 'Regole condivise' },
    { title: 'Database relazionale', detail: 'Relazioni e permessi' },
    { title: 'Report strutturati', detail: 'Grafici e indicatori' },
  ];

  protected readonly rules = [
    { name: 'Null + Unknown nel funnel', treatment: 'Unico gruppo: Non disponibile', context: '0,75% di record con null*' },
    { name: 'Categoria Other', treatment: 'Mantenuta distinta', context: 'Informazione presente nella fonte' },
    { name: 'Ordini e articoli', treatment: 'Aggregazione per granularità', context: 'Evitare conteggi duplicati' },
    { name: 'Commerce + Funnel', treatment: 'Relazione tra venditori', context: 'Validare copertura e cardinalità' },
  ];

  protected readonly roles = ['Amministratore', 'Analista', 'Lettore'];
}
