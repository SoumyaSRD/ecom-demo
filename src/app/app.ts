import { Component, OnInit, OnDestroy, ChangeDetectorRef, inject } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
import { ModalService } from './shared/services/modal.service';
import { SidebarService } from './services/sidebar.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class AppComponent implements OnInit, OnDestroy {
  private modalService = inject(ModalService);
  private sidebarService = inject(SidebarService);
  private cdr = inject(ChangeDetectorRef);

  showModal = false;
  modalConfig: any = null;
  isSidebarCollapsed = false;

  private destroy$ = new Subject<void>();

  constructor() { }

  ngOnInit(): void {
    this.modalService.modalState$
      .pipe(takeUntil(this.destroy$))
      .subscribe(state => {
        this.showModal = state.isOpen;
        this.modalConfig = state.config;
        this.cdr.detectChanges(); // Force change detection
      });

    this.sidebarService.isOpen$
      .pipe(takeUntil(this.destroy$))
      .subscribe(isOpen => {
        this.isSidebarCollapsed = !isOpen;
        this.cdr.detectChanges();
      });
  }

  onLoginSuccess(): void {
    this.modalService.close({ success: true });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
