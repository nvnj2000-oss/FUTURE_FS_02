import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { leadStatuses, LeadStatus } from '../../models/lead.model';
import { LeadService } from '../../services/lead.service';

@Component({
  selector: 'app-leads-list',
  imports: [FormsModule, RouterLink],
  templateUrl: './leads-list.component.html',
  styleUrl: './leads-list.component.scss'
})
export class LeadsListComponent {
  readonly leadService = inject(LeadService);
  readonly statuses = leadStatuses;
  readonly searchTerm = signal('');
  readonly statusFilter = signal<LeadStatus | 'All'>('All');
  readonly pendingDeleteId = signal<string | null>(null);

  readonly filteredLeads = computed(() => {
    const query = this.searchTerm().trim().toLowerCase();
    const status = this.statusFilter();

    return this.leadService.leads().filter((lead) => {
      const matchesQuery =
        !query ||
        lead.fullName.toLowerCase().includes(query) ||
        lead.email.toLowerCase().includes(query);
      const matchesStatus = status === 'All' || lead.status === status;

      return matchesQuery && matchesStatus;
    });
  });

  requestDelete(id: string): void {
    this.pendingDeleteId.set(id);
  }

  cancelDelete(): void {
    this.pendingDeleteId.set(null);
  }

  confirmDelete(): void {
    const id = this.pendingDeleteId();

    if (id) {
      this.leadService.deleteLead(id);
      this.pendingDeleteId.set(null);
    }
  }
}
