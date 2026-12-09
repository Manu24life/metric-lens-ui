export const DATA_SOURCES_DEMO = {
  sources: [
    {
      name: 'Brazilian E-Commerce',
      description: 'Ordini, articoli, clienti e venditori. La base per osservare vendite e qualità del servizio.',
    },
    {
      name: 'Marketing Funnel',
      description: "Lead e opportunità commerciali dei venditori. Una prospettiva sull'acquisizione B2B.",
    },
  ],
  preparation: [
    { title: 'File CSV', detail: 'Dati di origine' },
    { title: 'Pulizia e controlli', detail: 'Regole condivise' },
    { title: 'Database relazionale', detail: 'Relazioni e permessi' },
    { title: 'Report strutturati', detail: 'Grafici e indicatori' },
  ],
  rules: [
    { name: 'Null + Unknown nel funnel', treatment: 'Unico gruppo: Non disponibile', context: '0,75% di record con null*' },
    { name: 'Categoria Other', treatment: 'Mantenuta distinta', context: 'Informazione presente nella fonte' },
    { name: 'Ordini e articoli', treatment: 'Aggregazione per granularità', context: 'Evitare conteggi duplicati' },
    { name: 'Commerce + Funnel', treatment: 'Relazione tra venditori', context: 'Validare copertura e cardinalità' },
  ],
  roles: ['Amministratore', 'Analista', 'Lettore'],
} as const;
