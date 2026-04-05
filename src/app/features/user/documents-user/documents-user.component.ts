import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GlassCardComponent } from '../../../shared/components/glass-card/glass-card.component';

@Component({
  selector: 'app-documents-user',
  standalone: true,
  imports: [CommonModule, GlassCardComponent],
  templateUrl: './documents-user.component.html'
})
export class DocumentsUserComponent {
  docs = [
    { title: 'A Blok Kat Planı ve Temel Çizimi', type: 'PROJE', date: '10 Ekim', format: 'AutoCAD', size: '12.4 MB' },
    { title: 'Yüksekte Çalışma İSG Zorunlu Talimatı', type: 'GÜVENLİK', date: '05 Ekim', format: 'PDF', size: '1.2 MB' },
    { title: 'Boru Hattı Mekanik Vaziyet Planı', type: 'PROJE', date: '02 Ekim', format: 'PDF', size: '8.5 MB' },
    { title: 'Aylık Şantiye Çalışma Takvimi', type: 'RAPOR', date: '01 Ekim', format: 'Excel', size: '850 KB' }
  ];

  viewDoc(doc: any) {
    alert(`Şantiye360 Uyarı: ${doc.title} adlı proje dosyası telefonunuza/bilgisayarınıza açıldı (Dummy).`);
  }
}
