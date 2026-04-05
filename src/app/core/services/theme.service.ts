import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  isDarkMode = signal<boolean>(true); // Default to Dark since that is the brand

  constructor() {
    this.initTheme();
  }

  toggleDarkMode() {
    this.isDarkMode.set(!this.isDarkMode());
    this.updateDom();
  }

  private initTheme() {
    const stored = localStorage.getItem('santiye_theme');
    if (stored) {
      this.isDarkMode.set(stored === 'dark');
    } else {
      this.isDarkMode.set(true); 
    }
    this.updateDom();
  }

  private updateDom() {
    if (this.isDarkMode()) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('santiye_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('santiye_theme', 'light');
    }
  }
}
