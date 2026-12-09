import { DeferBlockBehavior, DeferBlockState, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Report } from './report';

describe('Report', () => {
  it('keeps the data section available while the category comparison is deferred', async () => {
    await TestBed.configureTestingModule({
      imports: [Report],
      providers: [provideRouter([])],
      deferBlockBehavior: DeferBlockBehavior.Manual,
    }).compileComponents();
    const fixture = TestBed.createComponent(Report);
    const view: HTMLElement = fixture.nativeElement;
    fixture.detectChanges();

    expect(view.querySelector('#dati .sales')).not.toBeNull();
    expect(view.querySelector('#dati .category-placeholder')).not.toBeNull();
    expect(view.querySelector('app-report-categories')).toBeNull();

    const [categories] = await fixture.getDeferBlocks();
    await categories.render(DeferBlockState.Complete);

    expect(view.querySelector('#dati .category-placeholder')).toBeNull();
    expect(view.querySelectorAll('#dati app-report-categories li')).toHaveLength(4);
  });
});
