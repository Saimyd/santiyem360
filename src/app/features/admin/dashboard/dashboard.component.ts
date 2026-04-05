import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GlassCardComponent } from '../../../shared/components/glass-card/glass-card.component';
import { NeonButtonComponent } from '../../../shared/components/neon-button/neon-button.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, GlassCardComponent, NeonButtonComponent],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent {
  stats = [
    { label: 'Aktif Personel', value: '45', iconClass: 'text-neon-gold border-neon-gold/50 bg-neon-gold/10' },
    { label: 'Bugün Dağıtılan Yevmiye', value: '62.500 ₺', iconClass: 'text-neon-green border-neon-green/50 bg-neon-green/10' },
    { label: 'Aktif Zimmetler', value: '142', iconClass: 'text-blue-400 border-blue-400/50 bg-blue-400/10' },
    { label: 'Bekleyen Avans', value: '3', iconClass: 'text-neon-red border-neon-red/50 bg-neon-red/10' }
  ];
  
  advanceRequests = [
    { id: 1, user: 'Ahmet Yılmaz', amount: 5000, reason: 'Kira Ödemesi', status: 'PENDING' },
    { id: 2, user: 'Mehmet Demir', amount: 2000, reason: 'Yol Masrafı', status: 'PENDING' }
  ];

  complaints = [
    { id: 1, user: 'Gizli Bildirim', subject: 'Yemekhane Temizliği', message: 'Ustaların öğle arasında girdiği B blok yemekhanesi düzenli dezenfekte edilmiyor.', date: 'Bugün 14:00', hasPhoto: true, attachedPhoto: 'yemekhane_kirli.jpg' },
    { id: 2, user: 'Ahmet Yılmaz', subject: 'Malzeme Tedarik Gecikmesi', message: 'C bloğundaki kırım işlemi için ekstra hilti lazım, 2 gündür bekliyoruz.', date: 'Dün 10:00', hasPhoto: false }
  ];

  activities = [
    { user: 'Hasan Çelik', action: '3000₺ Avans Talebi Onaylandı', time: '10 dk önce' },
    { user: 'Mehmet Demir', action: 'Bosch Kırıcı Zimmetlendi', time: '1 saat önce' },
    { user: 'Ali Veli', action: 'Günlük Yevmiye (1500₺) Hesaba Eklendi', time: '2 saat önce' }
  ];

  approveAdvance(id: number) {
    this.advanceRequests = this.advanceRequests.filter(r => r.id !== id);
    alert('Avans talebi onaylandı ve personelin bakiyesinden düşüldü.');
  }

  rejectAdvance(id: number) {
    this.advanceRequests = this.advanceRequests.filter(r => r.id !== id);
    alert('Avans talebi reddedildi.');
  }
}
