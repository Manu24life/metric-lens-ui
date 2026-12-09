import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from '@core/app.routes';

describe('Lumia workspace', () => {
  let fixture: ComponentFixture<App>;
  let view: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
    fixture = TestBed.createComponent(App);
    view = fixture.nativeElement;
    fixture.detectChanges();
    await TestBed.inject(Router).navigateByUrl('/');
    await fixture.whenStable();
  });

  it('renders the home screen', () => {
    expect(view.querySelector('h1')?.textContent).toContain('Nuove prospettive.');
  });

  it('opens the demo report from the home screen and links back to the question', async () => {
    await clickLink('Genera report');
    expect(view.querySelector('h1')?.textContent).toBe('Il ritmo delle vendite');
    expect(view.querySelector('.navigation [aria-current]')?.textContent).toContain('I miei report');
    expect(view.querySelector('.breadcrumbs [aria-current]')?.textContent).toBe('I miei report');

    await clickLink('Modifica');
    expect(TestBed.inject(Router).url).toBe('/#analysis-question');
    expect(view.querySelector('#analysis-question')).not.toBeNull();
  });

  it('opens the data sources from the home screen and links to the quality rules', async () => {
    await clickLink('Esplora le fonti');
    expect(view.querySelector('h1')?.textContent).toBe("Ogni risposta ha un'origine.");
    expect(view.querySelector('.navigation [aria-current]')?.textContent).toContain('Origini dati');

    await clickLink('Vedi dettagli');
    expect(TestBed.inject(Router).url).toBe('/origini-dati#qualita-dati');
    expect(view.querySelectorAll('.quality-table tbody tr')).toHaveLength(4);
  });

  async function clickLink(label: string) {
    const link = [...view.querySelectorAll('a')].find((item) => item.textContent?.trim() === label);
    expect(link).toBeDefined();
    link!.click();
    await fixture.whenStable();
    fixture.detectChanges();
  }
});
