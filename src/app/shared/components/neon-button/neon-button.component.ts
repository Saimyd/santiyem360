import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-neon-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './neon-button.component.html',
  styleUrls: ['./neon-button.component.css']
})
export class NeonButtonComponent {
  @Input() variant: 'primary' | 'danger' | 'warning' = 'primary';
  @Input() disabled: boolean = false;
  @Input() type: 'button' | 'submit' = 'button';
  @Input() fullWidth: boolean = false;
  @Output() onClick = new EventEmitter<Event>();

  get buttonClass(): string {
    const widthClass = this.fullWidth ? 'w-full' : '';
    const disabledClass = this.disabled ? 'opacity-50 cursor-not-allowed' : '';
    return `neon-btn-${this.variant} ${widthClass} ${disabledClass} shadow-md`;
  }

  handleClick(event: Event) {
    if (!this.disabled) {
      this.onClick.emit(event);
    }
  }
}
