import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class SidebarService {
    private isOpenSubject = new BehaviorSubject<boolean>(true);
    public isOpen$ = this.isOpenSubject.asObservable();

    toggle() {
        this.isOpenSubject.next(!this.isOpenSubject.value);
    }

    setOpen(isOpen: boolean) {
        this.isOpenSubject.next(isOpen);
    }

    get isOpen() {
        return this.isOpenSubject.value;
    }
}