import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GlassCardComponent } from '../../../shared/components/glass-card/glass-card.component';

@Component({
  selector: 'app-user-tasks',
  standalone: true,
  imports: [CommonModule, GlassCardComponent],
  templateUrl: './tasks-user.component.html'
})
export class UserTasksComponent {
  // Mock data
  announcements = [
    { title: 'Şantiye Giriş Çıkışları', content: 'Cuma günü saat 17:00 itibarıyla C bloğuna arka kapıdan malzeme girişi sınırlandırılacaktır.', date: 'Dün', priority: 'Yüksek' },
    { title: 'Maaş Ödemeleri', content: 'Prim ve yevmiye dağıtımları Çarşamba günü saat 10:00\'da muhasebe tarafından yapılacaktır.', date: 'Geçen Hafta', priority: 'Normal' }
  ];

  myTasks = [
    { id: 'T-01', description: 'A Blok 3.kat fayans kırımı ve temizliği bitirilecek. Molozlar atılacak.', status: 'Devam Ediyor', priority: 'Kritik', date: 'Bugün' }
  ];

  completeTask(task: any) {
    if(task.status !== 'Tamamlandı') {
      task.status = 'Tamamlandı';
      alert(`Teşekkürler! ${task.id} kodlu göreviniz (İş Emri) tamamlandı statüsü ile yönetime bildirildi.`);
    }
  }
}
