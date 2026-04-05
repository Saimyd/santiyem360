import { Component } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GlassCardComponent } from '../../../shared/components/glass-card/glass-card.component';
import { NeonButtonComponent } from '../../../shared/components/neon-button/neon-button.component';

@Component({
  selector: 'app-accounting',
  standalone: true,
  imports: [CommonModule, FormsModule, CurrencyPipe, GlassCardComponent, NeonButtonComponent],
  templateUrl: './accounting.component.html'
})
export class AccountingComponent {
  budget = 1500000;
  expenses = 345000;
  
  invoices = [
    { id: 'INV-2023-001', vendor: 'Koçtaş Yapı', type: 'Malzeme (Çimento)', amount: 45000, date: '12 Eki 2023', status: 'Ödendi' },
    { id: 'INV-2023-002', vendor: 'Demak Makina', type: 'Ekipman Alımı', amount: 120000, date: '14 Eki 2023', status: 'Bekliyor' },
    { id: 'INV-2023-003', vendor: 'SGK Kurumu', type: 'SGK Prim Ödemesi', amount: 84000, date: '15 Eki 2023', status: 'Ödendi' },
    { id: 'INV-2023-004', vendor: 'Personel (Hasan)', type: 'Günlük Yevmiyeler', amount: 96000, date: '15 Eki 2023', status: 'Ödendi' }
  ];

  newInvoice = { vendor: '', type: '', amount: null as number | null, status: 'Bekliyor' };
  showInvoiceForm = false;

  addInvoice() {
    if(!this.newInvoice.vendor || !this.newInvoice.amount) return;
    this.invoices.unshift({
      id: `INV-2023-00${this.invoices.length + 1}`,
      vendor: this.newInvoice.vendor,
      type: this.newInvoice.type,
      amount: this.newInvoice.amount,
      date: new Date().toLocaleDateString('tr-TR', {day: 'numeric', month: 'short', year: 'numeric'}),
      status: this.newInvoice.status
    });
    this.expenses += this.newInvoice.amount;
    this.showInvoiceForm = false;
    alert('Fatura ve gider kalemi başarıyla deftere kaydedildi.');
    this.newInvoice = { vendor: '', type: '', amount: null, status: 'Bekliyor' };
  }

  distributeSalaries() {
    this.invoices.unshift({
      id: `INV-2023-00${this.invoices.length + 1}`,
      vendor: 'Personel (Toplu Hakediş)',
      type: 'Aylık Toplu Bordro Dağıtımı',
      amount: 185000,
      date: new Date().toLocaleDateString('tr-TR', {day: 'numeric', month: 'short', year: 'numeric'}),
      status: 'Ödendi'
    });
    this.expenses += 185000;
    alert('Şantiyedeki tüm personellerin alacaklı hak edişleri sıfırlanıp IBAN hesaplarına iletildi, Gider defterine "Ödendi" olarak otomatik işlendi.');
  }
}
