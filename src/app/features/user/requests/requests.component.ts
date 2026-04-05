import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GlassCardComponent } from '../../../shared/components/glass-card/glass-card.component';
import { NeonButtonComponent } from '../../../shared/components/neon-button/neon-button.component';

@Component({
  selector: 'app-user-requests',
  standalone: true,
  imports: [CommonModule, FormsModule, GlassCardComponent, NeonButtonComponent],
  templateUrl: './requests.component.html'
})
export class UserRequestsComponent {
  activeTab = 'leave'; // leave, material, isg

  // Leave Form
  leaveModel = { startDate: '', days: null as number | null, reason: '' };
  // Material Form
  materialModel = { itemName: '', quantity: null as number | null, location: '', urgency: 'Normal', photo: null as string | null };
  // ISG Danger Form
  isgModel = { location: '', dangerType: '', description: '', photo: null as string | null };

  myRequests = [
    { type: 'İzin Talebi', desc: '14 Ekim itibarıyla 3 gün yıllık izin.', status: 'Bekliyor', date: 'Bugün' },
    { type: 'Malzeme Talep', desc: 'A Blok için 5 paket çimento.', status: 'Onaylandı', date: 'Dün' }
  ];

  setTab(tab: string) { this.activeTab = tab; }

  onFileSelected(event: any, formType: string) {
    const file = event.target.files[0];
    if (file) {
      if (formType === 'material') this.materialModel.photo = file.name;
      if (formType === 'isg') this.isgModel.photo = file.name;
    }
  }

  submitLeave() {
    if(!this.leaveModel.startDate || !this.leaveModel.days) return;
    this.addRequest('İzin Talebi', `${this.leaveModel.startDate} itibarıyla ${this.leaveModel.days} gün.`);
    this.leaveModel = { startDate: '', days: null, reason: '' };
  }

  submitMaterial() {
    if(!this.materialModel.itemName || !this.materialModel.quantity) return;
    const desc = `${this.materialModel.location} için ${this.materialModel.quantity} adet ${this.materialModel.itemName}. ${this.materialModel.photo ? '(Fotoğraflı)' : ''}`;
    this.addRequest('Malzeme Talep', desc);
    this.materialModel = { itemName: '', quantity: null, location: '', urgency: 'Normal', photo: null };
  }

  submitIsg() {
    if(!this.isgModel.location || !this.isgModel.dangerType) return;
    const desc = `[${this.isgModel.dangerType}] ${this.isgModel.location}: ${this.isgModel.description} ${this.isgModel.photo ? '(Fotoğraflı)' : ''}`;
    this.addRequest('İSG Tehlike', desc);
    this.isgModel = { location: '', dangerType: '', description: '', photo: null };
  }

  addRequest(type: string, desc: string) {
    this.myRequests.unshift({ type, desc, status: 'Bekliyor', date: 'Şimdi' });
    alert('Talebiniz başarıyla kaydedildi. Yönetici onay ekranına iletildi.');
  }
}
