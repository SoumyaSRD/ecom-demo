import { createAction, props } from '@ngrx/store';

export const toggleSidebar = createAction('[Sidebar] Toggle');
export const setSidebarOpen = createAction(
  '[Sidebar] Set Open',
  props<{ isOpen: boolean }>()
);
