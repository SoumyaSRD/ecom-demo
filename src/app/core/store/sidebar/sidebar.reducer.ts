import { createReducer, on } from '@ngrx/store';
import * as SidebarActions from './sidebar.actions';

export interface SidebarState {
  isOpen: boolean;
}

export const initialState: SidebarState = {
  isOpen: true
};

export const sidebarReducer = createReducer(
  initialState,
  on(SidebarActions.toggleSidebar, (state) => ({
    ...state,
    isOpen: !state.isOpen
  })),
  on(SidebarActions.setSidebarOpen, (state, { isOpen }) => ({
    ...state,
    isOpen
  }))
);
