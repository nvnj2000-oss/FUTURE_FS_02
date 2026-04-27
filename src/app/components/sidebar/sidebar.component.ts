import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  readonly links = [
    { label: 'Dashboard', route: '/dashboard', icon: 'D' },
    { label: 'Leads', route: '/leads', icon: 'L' },
    { label: 'Add Lead', route: '/leads/add', icon: '+' },
    { label: 'Reports', route: '/reports', icon: 'R' }
  ];

  logout(): void {
    this.authService.logout();
    this.router.navigateByUrl('/login');
  }
}
