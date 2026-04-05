import { Component } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { GlassCardComponent } from '../../../shared/components/glass-card/glass-card.component';
import { NeonButtonComponent } from '../../../shared/components/neon-button/neon-button.component';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, GlassCardComponent, NeonButtonComponent],
  templateUrl: './reports.component.html'
})
export class ReportsComponent {
  users = [
    { name: 'Saim Admin', email: 'admin@santiye.com', role: 'Proje Müdürü', accessLevel: 'Süper Yönetici' },
    { name: 'Ahmet Yılmaz', email: 'ahmet@santiye.com', role: 'Usta', accessLevel: 'Şantiye Çalışanı' },
    { name: 'Mehmet Demir', email: 'mehmet@santiye.com', role: 'Düz İşçi', accessLevel: 'Şantiye Çalışanı' },
    { name: 'Hasan Yücel', email: 'hasan.saha@santiye.com', role: 'Kalıp Şefi', accessLevel: 'Mühendis / Şef' }
  ];

  changeRole(user: any) {
     user.accessLevel = user.accessLevel === 'Şantiye Çalışanı' ? 'Mühendis / Şef' : 'Şantiye Çalışanı';
  }
}
