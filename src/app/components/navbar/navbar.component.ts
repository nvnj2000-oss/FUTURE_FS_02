import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LeadService } from '../../services/lead.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  readonly leadService = inject(LeadService);
}
