import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { ThemeService } from '../../../core/services/theme.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  router = inject(Router);
  themeService = inject(ThemeService);
  
  isAuthPage = false;
  isAdmin = false;
  isUser = false;

  constructor() {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
       const url = event.urlAfterRedirects;
       this.isAuthPage = url.includes('/login') || url.includes('/register');
       this.isAdmin = url.includes('/admin');
       this.isUser = url.includes('/user');
    });
  }
}
