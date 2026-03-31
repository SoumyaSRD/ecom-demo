import { createReducer, on } from '@ngrx/store';
import { AuthState } from '../../core/models/auth.model';
import * as AuthActions from './auth.actions';

const getInitialState = (): AuthState => {
  const token = localStorage.getItem('auth_token');
  const userStr = localStorage.getItem('user_data');
  
  if (token && userStr) {
    try {
      const user = JSON.parse(userStr);
      return {
        isAuthenticated: true,
        user,
        token,
        loading: false,
        error: null
      };
    } catch (e) {
      return {
        isAuthenticated: false,
        user: null,
        token: null,
        loading: false,
        error: null
      };
    }
  }
  
  return {
    isAuthenticated: false,
    user: null,
    token: null,
    loading: false,
    error: null
  };
};

export const initialState: AuthState = getInitialState();

export const authReducer = createReducer(
  initialState,
  on(AuthActions.login, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(AuthActions.loginSuccess, (state, { user, token }) => ({
    ...state,
    isAuthenticated: true,
    user,
    token,
    loading: false,
    error: null
  })),
  on(AuthActions.loginFailure, (state, { error }) => ({
    ...state,
    isAuthenticated: false,
    user: null,
    token: null,
    loading: false,
    error
  })),
  on(AuthActions.logout, () => ({
    ...initialState
  })),
  on(AuthActions.restoreUser, (state, { user, token }) => ({
    ...state,
    isAuthenticated: true,
    user,
    token,
    loading: false,
    error: null
  }))
);
