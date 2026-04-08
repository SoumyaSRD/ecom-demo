import { createAction, props } from '@ngrx/store';
import { User, LoginCredentials } from '../../models/auth.model';
import {
  LOGIN,
  LOGIN_SUCCESS,
  LOGIN_FAILURE,
  LOGOUT,
  RESTORE_USER
} from './auth.action-type';

export const login = createAction(
  LOGIN,
  props<{ credentials: LoginCredentials }>()
);

export const loginSuccess = createAction(
  LOGIN_SUCCESS,
  props<{ user: User; token: string }>()
);

export const loginFailure = createAction(
  LOGIN_FAILURE,
  props<{ error: string }>()
);

export const logout = createAction(LOGOUT);

export const restoreUser = createAction(
  RESTORE_USER,
  props<{ user: User; token: string }>()
);

