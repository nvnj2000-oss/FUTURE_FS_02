import { Component, computed, inject } from '@angular/core';
import { LeadService } from '../../services/lead.service';

@Component({
  selector: 'app-reports',
  templateUrl: './reports.component.html',
  styleUrl: './reports.component.scss'
})
export class ReportsComponent {
  readonly leadService = inject(LeadService);

  readonly sourceRows = computed(() => {
    const summary = this.leadService.bySource();
    const max = Math.max(...Object.values(summary), 1);

    return Object.entries(summary).map(([label, value]) => ({
      label,
      value,
      width: `${(value / max) * 100}%`
    }));
  });

  readonly statusRows = computed(() => {
    const summary = this.leadService.byStatus();
    const max = Math.max(...Object.values(summary), 1);

    return Object.entries(summary).map(([label, value]) => ({
      label,
      value,
      width: `${(value / max) * 100}%`
    }));
  });

  readonly conversionRate = computed(() => {
    const total = this.leadService.totalLeads();
    return total ? Math.round((this.leadService.convertedLeads() / total) * 100) : 0;
  });
}
