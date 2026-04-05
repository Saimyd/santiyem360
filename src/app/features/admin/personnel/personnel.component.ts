import { Component } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GlassCardComponent } from '../../../shared/components/glass-card/glass-card.component';
import { NeonButtonComponent } from '../../../shared/components/neon-button/neon-button.component';

@Component({
  selector: 'app-personnel',
  standalone: true,
  imports: [CommonModule, FormsModule, CurrencyPipe, GlassCardComponent, NeonButtonComponent],
  templateUrl: './personnel.component.html'
})
export class PersonnelComponent {
  personnels = [
    { id: 1, name: 'Ahmet Yılmaz', role: 'Usta', dailyWage: 1500, balance: 4500, workedDays: 14, status: 'Aktif', email: 'ahmet@santiye.com', pass: '***', sgk: 'Sigortalı (Aktif)', shiftPhotoIn: true, shiftPhotoOut: false, isg: 'Tamamlandı' },
    { id: 2, name: 'Mehmet Demir', role: 'Düz İşçi', dailyWage: 1000, balance: -2000, workedDays: 12, status: 'İzinli', email: 'mehmet@santiye.com', pass: '***', sgk: 'Onay Bekliyor', shiftPhotoIn: false, shiftPhotoOut: false, isg: 'Eksik' }
  ];

  showNewPersonnelForm = false;
  newP = { name: '', role: '', dailyWage: 0, email: '', pass: '', sgk: 'Sigortalı (Aktif)', shiftPhotoIn: false, shiftPhotoOut: false, isg: 'Eksik' };
  
  selectedFileUser: any = null;

  openFile(p: any) { this.selectedFileUser = p; }
  closeFile() { this.selectedFileUser = null; }

  addPuantaj(personnel: any) {
    if (personnel.status !== 'Aktif') {
      alert(`${personnel.name} şu an aktif değil!`); return;
    }
    personnel.workedDays += 1;
    personnel.balance += personnel.dailyWage;
    alert(`${personnel.name} puantaj işlendi. Yeni Bakiye: ${personnel.balance}`);
  }

  savePersonnel() {
    this.personnels.push({
      id: Date.now(),
      name: this.newP.name,
      role: this.newP.role,
      dailyWage: this.newP.dailyWage,
      balance: 0,
      workedDays: 0,
      status: 'Aktif',
      email: this.newP.email,
      pass: this.newP.pass,
      sgk: this.newP.sgk,
      isg: this.newP.isg,
      shiftPhotoIn: false,
      shiftPhotoOut: false
    });
    this.showNewPersonnelForm = false;
    alert('Yeni personel oluşturuldu ve SGK/İSG durumu atandı.');
    this.newP = { name: '', role: '', dailyWage: 0, email: '', pass: '', sgk: 'Sigortalı (Aktif)', shiftPhotoIn: false, shiftPhotoOut: false, isg: 'Eksik' };
  }
}
