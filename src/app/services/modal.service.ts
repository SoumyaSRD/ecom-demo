import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class ModalService {
    private loginModalSubject = new BehaviorSubject<boolean>(false);
    public loginModal$ = this.loginModalSubject.asObservable();

    showLoginModal() {
        this.loginModalSubject.next(true);
    }

    hideLoginModal() {
        this.loginModalSubject.next(false);
    }
}