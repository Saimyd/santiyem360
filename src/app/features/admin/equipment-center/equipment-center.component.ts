import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GlassCardComponent } from '../../../shared/components/glass-card/glass-card.component';
import { NeonButtonComponent } from '../../../shared/components/neon-button/neon-button.component';

@Component({
  selector: 'app-equipment-center',
  standalone: true,
  imports: [CommonModule, FormsModule, GlassCardComponent, NeonButtonComponent],
  templateUrl: './equipment-center.component.html'
})
export class EquipmentCenterComponent {
  inventory = [
    { id: 'EQ-001', name: 'Bosch Kırıcı Delici', category: 'Elektrikli Aletler', total: 5, available: 3 },
    { id: 'EQ-002', name: 'Lazer Metre (Leica)', category: 'Ölçüm Cihazları', total: 2, available: 0 },
    { id: 'EQ-003', name: 'Hitachi Taşlama', category: 'Elektrikli Aletler', total: 4, available: 4 },
  ];

  assignments = [
    { id: 1, eqCode: 'EQ-001', eqName: 'Bosch Kırıcı Delici', user: 'Ahmet Yılmaz', date: '01.10.2023 14:30', status: 'ACTIVE' },
    { id: 2, eqCode: 'EQ-002', eqName: 'Lazer Metre (Leica)', user: 'Mehmet Demir', date: '05.10.2023 09:15', status: 'ACTIVE' }
  ];

  showAssignForm = false;
  newAssign = { userId: '', eqId: '' };

  assignEquipment() {
     if(!this.newAssign.userId || !this.newAssign.eqId) return;
     const inv = this.inventory.find(e => e.id === this.newAssign.eqId);
     if (inv && inv.available > 0) {
        inv.available -= 1;
        this.assignments.unshift({
           id: Date.now(),
           eqCode: inv.id,
           eqName: inv.name,
           user: this.newAssign.userId,
           date: new Date().toLocaleString('tr-TR'),
           status: 'ACTIVE'
        });
        alert('Ekipman başarıyla zimmetlendi. Stok güncellendi.');
        this.showAssignForm = false;
     } else {
        alert('Stokta bu ekipmandan kalmamıştır!');
     }
  }

  returnEquipment(assignment: any) {
    if(confirm(`${assignment.eqName} aletini teslim almak istediğinize emin misiniz?`)) {
      assignment.status = 'RETURNED';
      const inv = this.inventory.find(e => e.id === assignment.eqCode);
      if(inv) inv.available += 1;
    }
  }
}
