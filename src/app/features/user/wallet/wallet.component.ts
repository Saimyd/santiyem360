import { Component, signal } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GlassCardComponent } from '../../../shared/components/glass-card/glass-card.component';
import { NeonButtonComponent } from '../../../shared/components/neon-button/neon-button.component';

@Component({
  selector: 'app-wallet',
  standalone: true,
  imports: [CommonModule, FormsModule, CurrencyPipe, GlassCardComponent, NeonButtonComponent],
  templateUrl: './wallet.component.html',
  styleUrls: ['./wallet.component.css']
})
export class WalletComponent {
  balance = signal<number>(24500.00);
  dailyWage = signal<number>(1500.00);
  
  sgkInfo = { entryDate: '15.02.2023', status: 'Sigortalı / Aktif', no: '12839128391', isg: 'Geçerli (Tamamlandı)', workedDays: 14 };
  showComplaintForm = false;
  comp = { subject: '', message: '', attachedPhoto: null as string | null };

  shiftStatus = 'OUT';
  shiftLoading = false;
  
  onShiftPhotoSelected(event: any) {
     const file = event.target.files[0];
     if (file) {
       this.shiftLoading = true;
       setTimeout(() => {
          this.shiftStatus = this.shiftStatus === 'OUT' ? 'IN' : 'OUT';
          this.shiftLoading = false;
          alert(`Mesai ${this.shiftStatus === 'IN' ? 'başlangıç' : 'bitiş'} fotoğrafınız (lokasyonla birlikte) sisteme yüklendi ve puantajınız işlendi.`);
       }, 1500);
     }
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.comp.attachedPhoto = file.name;
    }
  }

  transactions = [
    { date: '12 Eki 18:00', type: 'Günlük Yevmiye', amount: 1500, isPositive: true, status: 'APPROVED' },
    { date: '10 Eki 14:30', type: 'Avans Verildi', amount: -5000, isPositive: false, status: 'APPROVED' },
    { date: 'Bugün 09:00', type: 'Avans Talebi', amount: -2000, isPositive: false, status: 'PENDING' }
  ];

  showAdvanceForm = false;
  adv = { amount: null as number | null, reason: '' };

  requestAdvance() {
    if(!this.adv.amount || !this.adv.reason) return;
    this.transactions.unshift({
      date: 'Az Önce',
      type: 'Avans Talebi',
      amount: -Math.abs(this.adv.amount),
      isPositive: false,
      status: 'PENDING'
    });
    alert("Avans talebi anında yönetici paneline düştü.");
    this.showAdvanceForm = false;
    this.adv = { amount: null, reason: '' };
  }

  submitComplaint() {
    if(!this.comp.subject || !this.comp.message) return;
    alert("Bildiriminiz yönetici tarafındaki 'Şikayet Merkezi' havuzuna gizlilikle gönderildi.");
    this.showComplaintForm = false;
    this.comp = { subject: '', message: '', attachedPhoto: null };
  }
}
