import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GlassCardComponent } from '../../../shared/components/glass-card/glass-card.component';

@Component({
  selector: 'app-audit-log',
  standalone: true,
  imports: [CommonModule, GlassCardComponent],
  templateUrl: './audit-log.component.html'
})
export class AuditLogComponent {
  logs = [
    { datetime: '2023-10-14 14:32:11', user: 'Admin Saim', role: 'Süper Yönetici', action: 'GÖREV_ATAMASI', target: 'Kalıp Ekibi', detail: 'T-02 İş emri oluşturuldu.' },
    { datetime: '2023-10-14 13:05:44', user: 'Ahmet Yılmaz', role: 'Usta', action: 'ONAY_TALEBİ', target: 'Depo', detail: '5 Paket çimento istendi.' },
    { datetime: '2023-10-14 10:45:00', user: 'Admin Saim', role: 'Süper Yönetici', action: 'KULLANICI_YETKİ', target: 'Mehmet Demir', detail: 'Erişim yetkisi Şantiye Çalışanı olarak güncellendi.' },
    { datetime: '2023-10-13 17:00:20', user: 'Mehmet Demir', role: 'İşçi', action: 'MESAİ_BAŞLANGICI', target: 'Sistem', detail: 'GPS 41.0182, Selfie ile donatılı check-in yapıldı.' },
    { datetime: '2023-10-13 14:12:08', user: 'Admin Saim', role: 'Süper Yönetici', action: 'FATURA_GİRİŞİ', target: 'Muhasebe', detail: '14,500 ₺ değerinde yeni malzeme gideri eklendi.' }
  ];
}
