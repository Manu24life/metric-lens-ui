import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { WORKSPACE_ANCHORS, WORKSPACE_SECTIONS } from '@core/navigation/workspace-links';
import { Badge } from '@shared/ui/badge/badge';

import { ReportCategories } from './categories/report-categories';
import { REPORT_DEMO } from './report-demo.data';

@Component({
  selector: 'app-report',
  imports: [RouterLink, Badge, ReportCategories],
  templateUrl: './report.html',
  styleUrls: ['./report.css', './report-bars.css'],
})
export class Report {
  protected readonly sections = WORKSPACE_SECTIONS;
  protected readonly anchors = WORKSPACE_ANCHORS;
  protected readonly demo = REPORT_DEMO;
}
