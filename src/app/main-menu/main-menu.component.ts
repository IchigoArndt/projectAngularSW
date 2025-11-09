import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

type Section = 'dashboard' | 'perfil' | 'competencias' | 'trilhas' | 'alertas';

@Component({
  selector: 'app-main-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './main-menu.component.html',
  styleUrl: './main-menu.component.scss',
})
export class MainMenuComponent {
  userName = 'Marcelo Santos';
  activeSection: Section = 'dashboard';

  constructor(private readonly router: Router) {}

  navigateTo(section: Section): void {
    this.activeSection = section;

    if (section === 'dashboard' || section === 'perfil') {
      this.router.navigate(['/dashboard'], { queryParams: { section } });
    }
  }

  logout(): void {
    this.router.navigate(['/login']);
  }
}
