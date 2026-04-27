import { Component, computed, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { leadSources, leadStatuses } from '../../models/lead.model';
import { LeadService } from '../../services/lead.service';

@Component({
  selector: 'app-lead-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './lead-form.component.html',
  styleUrl: './lead-form.component.scss'
})
export class LeadFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly leadService = inject(LeadService);

  readonly sources = leadSources;
  readonly statuses = leadStatuses;
  readonly leadId = this.route.snapshot.paramMap.get('id');
  readonly isEditMode = Boolean(this.leadId);
  readonly currentLead = computed(() => (this.leadId ? this.leadService.getLead(this.leadId) : undefined));

  readonly form = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.minLength(8)]],
    company: ['', Validators.required],
    source: [leadSources[0], Validators.required],
    status: [leadStatuses[0], Validators.required],
    notes: ['', Validators.required]
  });

  constructor() {
    const lead = this.currentLead();

    if (lead) {
      this.form.patchValue({
        fullName: lead.fullName,
        email: lead.email,
        phone: lead.phone,
        company: lead.company,
        source: lead.source,
        status: lead.status,
        notes: lead.notes
      });
    }
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const lead = this.form.getRawValue();

    if (this.isEditMode && this.leadId) {
      this.leadService.updateLead(this.leadId, lead);
    } else {
      this.leadService.addLead(lead);
    }

    this.router.navigateByUrl('/leads');
  }

  hasError(controlName: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[controlName];
    return control.invalid && (control.dirty || control.touched);
  }
}
