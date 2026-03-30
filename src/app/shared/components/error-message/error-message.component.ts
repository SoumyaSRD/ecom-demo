import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-error-message',
  standalone: false,
  templateUrl: './error-message.component.html',
  styleUrl: './error-message.component.css'
})
export class ErrorMessageComponent {
  @Input() message: string = 'An error occurred';
  @Input() showRetry: boolean = false;
  @Input() retryText: string = 'Retry';

  @Output() retry = new EventEmitter<void>();
}
