import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { GlassCardComponent } from '../../../shared/components/glass-card/glass-card.component';
import { NeonButtonComponent } from '../../../shared/components/neon-button/neon-button.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, GlassCardComponent, NeonButtonComponent],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  authService = inject(AuthService);
  router = inject(Router);

  activeTab: 'admin' | 'user' = 'user';
  email = '';
  password = '';
  isLoading = false;
  errorMsg = '';

  features = [
    { icon: '📦', label: 'Malzeme ve Stok Takibi', color: 'bg-amber-500' },
    { icon: '👷', label: 'Personel SGK ve Puantaj Yönetimi', color: 'bg-emerald-500' },
    { icon: '💰', label: 'Muhasebe ve Fatura Takibi', color: 'bg-blue-500' },
    { icon: '🔐', label: 'Firebase Bulut Güvenliği', color: 'bg-purple-500' },
  ];

  setTab(tab: 'admin' | 'user') {
    this.activeTab = tab;
    this.errorMsg = '';
  }

  async onSubmit() {
    if (!this.email || !this.password) return;
    this.isLoading = true;
    this.errorMsg = '';
    
    try {
      await this.authService.login(this.email, this.password);
      if (this.activeTab === 'admin') {
        this.router.navigate(['/admin/dashboard']);
      } else {
        this.router.navigate(['/user/wallet']);
      }
    } catch (error: any) {
      if (error.code === 'auth/invalid-credential' || error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') {
         this.errorMsg = 'Hatalı sistem adresi veya güvenlik şifresi girdiniz.';
      } else {
         this.errorMsg = 'Ağ sunucusuna bağlanılamadı. Lütfen internetinizi kontrol edin.';
      }
    } finally {
      this.isLoading = false;
    }
  }
}
