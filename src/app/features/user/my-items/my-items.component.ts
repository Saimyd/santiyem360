import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GlassCardComponent } from '../../../shared/components/glass-card/glass-card.component';

@Component({
  selector: 'app-my-items',
  standalone: true,
  imports: [CommonModule, GlassCardComponent],
  templateUrl: './my-items.component.html',
  styleUrls: ['./my-items.component.css']
})
export class MyItemsComponent {
  items = [
    { name: 'Bosch Kırıcı Delici', assignedAt: '01.10.2023', code: 'EQ-001' },
    { name: 'Lazer Metre (Leica)', assignedAt: '05.10.2023', code: 'EQ-045' },
    { name: 'Baret & Yelek (Set)', assignedAt: '12.09.2023', code: 'EQ-SET-12' }
  ];
}
