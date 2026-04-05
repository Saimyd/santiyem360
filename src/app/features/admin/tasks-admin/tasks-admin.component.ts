import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GlassCardComponent } from '../../../shared/components/glass-card/glass-card.component';
import { NeonButtonComponent } from '../../../shared/components/neon-button/neon-button.component';

@Component({
  selector: 'app-tasks-admin',
  standalone: true,
  imports: [CommonModule, FormsModule, GlassCardComponent, NeonButtonComponent],
  templateUrl: './tasks-admin.component.html'
})
export class TasksAdminComponent {
  announcements = [
    { title: 'Şantiye Giriş Çıkışları', content: 'Cuma günü saat 17:00 itibarıyla C bloğuna arka kapıdan malzeme girişi araç trafiğine kapatılacaktır.', date: 'Dün', priority: 'Yüksek' },
    { title: 'Maaş Ödemeleri', content: 'Prim ve yevmiye dağıtımları Çarşamba günü saat 10:00\'da yapılacaktır.', date: 'Geçen Hafta', priority: 'Normal' }
  ];

  tasks = [
    { id: 'T-01', assignee: 'Ahmet Yılmaz', description: 'A Blok 3.kat fayans kırımı bitirilecek.', status: 'Devam Ediyor', priority: 'Kritik' },
    { id: 'T-02', assignee: 'Kalıp Ekibi', description: 'Bodrum kat tabliye beton dökümüne hazırlanacak.', status: 'Devam Ediyor', priority: 'Kritik' },
    { id: 'T-03', assignee: 'Elektrik Ekibi', description: 'Şantiye ana panosu topraklama hattı çekilecek.', status: 'Tamamlandı', priority: 'Normal' }
  ];

  newAnn = { title: '', content: '', priority: 'Normal' };
  newTask = { assignee: '', description: '', priority: 'Normal' };

  showAnnForm = false;
  showTaskForm = false;

  addAnn() {
    if(!this.newAnn.title || !this.newAnn.content) return;
    this.announcements.unshift({...this.newAnn, date: 'Bugün'});
    this.newAnn = { title: '', content: '', priority: 'Normal' };
    this.showAnnForm = false;
  }

  addTask() {
    if(!this.newTask.assignee || !this.newTask.description) return;
    this.tasks.unshift({...this.newTask, id: 'T-' + (this.tasks.length + 1).toString().padStart(2, '0'), status: 'Atandı'});
    this.newTask = { assignee: '', description: '', priority: 'Normal' };
    this.showTaskForm = false;
  }
}
