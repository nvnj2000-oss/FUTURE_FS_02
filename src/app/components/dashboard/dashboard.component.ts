import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LeadService } from '../../services/lead.service';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  readonly leadService = inject(LeadService);
  readonly recentLeads = computed(() => this.leadService.leads().slice(0, 5));

  readonly stats = computed(() => [
    { label: 'Total Leads', value: this.leadService.totalLeads(), tone: 'blue' },
    { label: 'New Leads', value: this.leadService.newLeads(), tone: 'cyan' },
    { label: 'Contacted Leads', value: this.leadService.contactedLeads(), tone: 'amber' },
    { label: 'Converted Leads', value: this.leadService.convertedLeads(), tone: 'green' }
  ]);
}
