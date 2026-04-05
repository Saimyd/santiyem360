import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { NeonButtonComponent } from '../../../shared/components/neon-button/neon-button.component';
import { AuthService } from '../../../core/services/auth.service';
import { FirestoreService } from '../../../core/services/firestore.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, NeonButtonComponent],
  templateUrl: './register.component.html'
})
export class RegisterComponent {
  authService = inject(AuthService);
  router = inject(Router);
  firestoreService = inject(FirestoreService);

  activeTab = 'corporate'; // corporate, personnel
  
  corporateForm = { companyName: '', taxNumber: '', adminName: '', email: '', password: '' };
  personnelForm = { tcNo: '', fullName: '', role: 'Usta', iban: '', email: '', password: '' };

  isLoading = false;
  errorMsg = '';

  setTab(tab: string) {
    this.activeTab = tab;
    this.errorMsg = '';
  }

  async registerCorporate() {
    if(!this.corporateForm.companyName || !this.corporateForm.email || !this.corporateForm.password) return;
    this.isLoading = true;
    this.errorMsg = '';
    try {
      const res = await this.authService.register(this.corporateForm.email, this.corporateForm.password);
      await this.firestoreService.addDocument('users', {
         uid: res.user.uid,
         email: this.corporateForm.email,
         name: this.corporateForm.adminName,
         companyName: this.corporateForm.companyName,
         taxNumber: this.corporateForm.taxNumber,
         role: 'Yönetici'
      });
      alert('Tebrikler, Firmanız bulut sistemine entegre oldu! Şantiye alanı yaratıldı. Yönetici Paneline Yönlendiriliyorsunuz.');
      this.router.navigate(['/admin/dashboard']);
    } catch(e: any) {
      if(e.code === 'auth/email-already-in-use') {
         alert('Bu e-posta adresi ile açılmış başka bir şantiye hesabı mevcut.');
      } else {
         alert('Kayıt esnasında sunucu bazlı bir hata meydana geldi: ' + e.message);
      }
    } finally {
      this.isLoading = false;
    }
  }

  async registerPersonnel() {
    if(!this.personnelForm.email || !this.personnelForm.password || !this.personnelForm.fullName) return;
    this.isLoading = true;
    this.errorMsg = '';
    try {
      const res = await this.authService.register(this.personnelForm.email, this.personnelForm.password);
      await this.firestoreService.addDocument('users', {
         uid: res.user.uid,
         email: this.personnelForm.email,
         name: this.personnelForm.fullName,
         tcNo: this.personnelForm.tcNo,
         role: this.personnelForm.role,
         iban: this.personnelForm.iban
      });
      alert('Tebrikler usta! Personel kaydınız cloud sistemine başarıyla kaydedildi. Cüzdana yönlendiriliyorsunuz.');
      this.router.navigate(['/user/wallet']);
    } catch(e: any) {
      if(e.code === 'auth/email-already-in-use') {
         alert('Bu hesapla açılmış bir personel hesabı aktif duruyor.');
      } else {
         alert('Kayıt esnasında sunucu bazlı bir hata meydana geldi: ' + e.message);
      }
    } finally {
      this.isLoading = false;
    }
  }
}
