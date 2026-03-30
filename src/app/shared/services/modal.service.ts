import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface ModalConfig {
  id: string;
  data?: any;
  options?: {
    backdrop?: boolean;
    keyboard?: boolean;
    size?: 'sm' | 'md' | 'lg' | 'xl';
  };
}

interface ModalState {
  isOpen: boolean;
  config: ModalConfig | null;
}

@Injectable({
  providedIn: 'root'
})
export class ModalService {
  private modalStateSubject = new BehaviorSubject<ModalState>({
    isOpen: false,
    config: null
  });

  public modalState$ = this.modalStateSubject.asObservable();

  private afterCloseCallback: ((result?: any) => void) | null = null;

  open(config: ModalConfig, afterClose?: (result?: any) => void): void {
    this.afterCloseCallback = afterClose || null;
    
    this.modalStateSubject.next({
      isOpen: true,
      config
    });
  }

  close(result?: any): void {
    this.modalStateSubject.next({
      isOpen: false,
      config: null
    });

    if (this.afterCloseCallback) {
      this.afterCloseCallback(result);
      this.afterCloseCallback = null;
    }
  }

  isOpen(): boolean {
    return this.modalStateSubject.value.isOpen;
  }

  getCurrentConfig(): ModalConfig | null {
    return this.modalStateSubject.value.config;
  }
}
