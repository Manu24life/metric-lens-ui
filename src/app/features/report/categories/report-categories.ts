import { Component } from '@angular/core';

import { REPORT_CATEGORIES } from './report-categories.data';

@Component({
  selector: 'app-report-categories',
  templateUrl: './report-categories.html',
  styleUrls: ['./report-categories.css', '../report-bars.css'],
})
export class ReportCategories {
  protected readonly categories = REPORT_CATEGORIES;
}
