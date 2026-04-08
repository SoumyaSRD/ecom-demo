import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Store } from '@ngrx/store';

import * as SidebarSelectors from './core/store/sidebar/sidebar.selectors';
import { ModalService } from './shared/services/modal.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent {
  private readonly modalService = inject(ModalService);
  private readonly store = inject(Store);

  // --- Store State (Signals) ---
  readonly isSidebarOpen = toSignal(this.store.select(SidebarSelectors.selectIsSidebarOpen), { initialValue: true });

  // --- Modal State (Signals) ---
  readonly modalState = toSignal(this.modalService.modalState$);

  // Derived signals from modal state for easier template access
  readonly showModal = () => this.modalState()?.isOpen ?? false;
  readonly modalConfig = () => this.modalState()?.config;

  onLoginSuccess(): void {
    this.modalService.close({ success: true });
  }
}

