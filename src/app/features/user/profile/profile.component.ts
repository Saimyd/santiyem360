import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GlassCardComponent } from '../../../shared/components/glass-card/glass-card.component';
import { AuthService } from '../../../core/services/auth.service';
import { FirestoreService } from '../../../core/services/firestore.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, GlassCardComponent],
  templateUrl: './profile.component.html'
})
export class ProfileComponent {
  authService = inject(AuthService);
  firestoreService = inject(FirestoreService);

  profile = {
    name: this.authService.currentUser()?.email || 'Şantiye Üyesi',
    role: 'Personel', 
    email: this.authService.currentUser()?.email || '', 
    phone: '', 
    iban: ''
  };

  showPayrollModal = false;
  payrollData = { month: 'Ekim 2023', baseSalary: 15000, overtime: 3500, sgkCut: -1500, advanceCut: -2000, netPay: 15000 };

  async ngOnInit() {
     const email = this.authService.currentUser()?.email;
     if (email) {
       const users = await this.firestoreService.getCollectionData('users', {field: 'email', operator: '==', value: email});
       if(users && users.length > 0) {
         const dbUser: any = users[0];
         this.profile.name = dbUser.name || this.profile.name;
         this.profile.role = dbUser.role || this.profile.role;
         this.profile.phone = dbUser.phone || this.profile.phone;
         this.profile.iban = dbUser.iban || this.profile.iban;
       }
     }
  }

  openPayroll() { this.showPayrollModal = true; }
  closePayroll() { this.showPayrollModal = false; }

  async saveProfile() {
    const email = this.profile.email;
    if (email) {
       const users = await this.firestoreService.getCollectionData('users', {field: 'email', operator: '==', value: email});
       if(users && users.length > 0) {
         await this.firestoreService.updateDocument('users', users[0].id, {
           name: this.profile.name,
           phone: this.profile.phone,
           iban: this.profile.iban
         });
         alert('Profil güncellemeleriniz Firebase sunucusuna başarıyla yansıdı.');
       }
    }
  }
}
