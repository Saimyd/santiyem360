import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GlassCardComponent } from '../../../shared/components/glass-card/glass-card.component';

@Component({
  selector: 'app-admin-requests',
  standalone: true,
  imports: [CommonModule, GlassCardComponent],
  templateUrl: './requests-admin.component.html'
})
export class AdminRequestsComponent {
  activeTab = 'leaves';

  leaves = [
    { id: 1, user: 'Ahmet Yılmaz', role: 'Şantiye Ustası', desc: '14 Ekim itibarıyla 3 gün yıllık izin.', status: 'Bekliyor', date: 'Bugün 09:30' }
  ];

  materials = [
    { id: 1, user: 'Kalıp Ekibi', item: '5 paket çimento', location: 'A Blok Çatı', urgency: 'Acil', status: 'Bekliyor', date: 'Dün 14:00' }
  ];

  isg = [
    { id: 1, user: 'Gizli Bildirim', type: 'Yüksekte Çalışma', location: 'C Blok 4.Kat', desc: 'İnşaat iskelesinde emniyet kemeri kullanılmıyor ve parmaklıklar yok.', status: 'Bekliyor', date: 'Bugün 10:15', hasPhoto: true }
  ];

  setTab(tab: string) { this.activeTab = tab; }

  approve(item: any) { 
     item.status = 'Onaylandı'; 
     alert('İşlem başarılı, personelin modülüne statü iletildi.');
  }
  reject(item: any) { 
     item.status = 'Reddedildi'; 
  }
}
