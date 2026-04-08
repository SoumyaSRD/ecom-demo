import { createAction, props } from '@ngrx/store';
import {
  TOGGLE_SIDEBAR,
  SET_SIDEBAR_OPEN
} from './sidebar.action-type';

export const toggleSidebar = createAction(TOGGLE_SIDEBAR);
export const setSidebarOpen = createAction(
  SET_SIDEBAR_OPEN,
  props<{ isOpen: boolean }>()
);
