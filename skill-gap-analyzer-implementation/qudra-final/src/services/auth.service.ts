/** Authentication backed by the QUDRA API. Never create a local session on API failure. */

import { apiClient, RemoteUser, TokenResponse } from './api';
import { User, UserRole } from './types';
import { QudraStore } from './store';

export interface SignUpPayload {
  fullName: string;
  email: string;
  role?: UserRole;
  password?: string;
  acceptTerms?: boolean;
}

export interface LoginPayload {
  email: string;
  password?: string;
}

const PENDING_EMAIL_KEY = 'qudra_pending_email';

function mapRemoteUserToDomain(remoteUser: RemoteUser, role: UserRole = 'talent'): User {
  return {
    id: remoteUser.id,
    email: remoteUser.email,
    username: remoteUser.email.split('@')[0],
    fullName: remoteUser.full_name,
    role,
    avatarUrl: `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(remoteUser.full_name)}`,
    headline: 'مطور معتمد في منصة قُدرة',
    bio: '',
    isEmailVerified: remoteUser.email_verified,
    isOnboarded: true,
    createdAt: remoteUser.created_at,
  };
}

export const AuthService = {
  isAuthenticated(): boolean {
    return apiClient.isAuthenticated();
  },

  async getCurrentUser(): Promise<User | null> {
    if (!apiClient.isAuthenticated()) return null;
    try {
      const remoteUser = await apiClient.get<RemoteUser>('/api/v1/users/me');
      const user = mapRemoteUserToDomain(remoteUser);
      QudraStore.setUser(user);
      return user;
    } catch {
      return null;
    }
  },

  /** Creates a backend account but does not sign in before the email is verified. */
  async signUp(payload: SignUpPayload): Promise<User> {
    if (!payload.password || payload.password.length < 8) {
      throw new Error('كلمة المرور يجب ألا تقل عن 8 أحرف.');
    }
    const remoteUser = await apiClient.post<RemoteUser>(
      '/api/v1/auth/register',
      { email: payload.email.trim(), password: payload.password, full_name: payload.fullName.trim() },
      { skipAuth: true }
    );
    localStorage.setItem(PENDING_EMAIL_KEY, remoteUser.email);
    return mapRemoteUserToDomain(remoteUser, payload.role || 'talent');
  },

  async login(payload: LoginPayload): Promise<User> {
    if (!payload.password) throw new Error('يرجى إدخال كلمة المرور.');
    apiClient.clearToken();
    const tokenResponse = await apiClient.postForm<TokenResponse>(
      '/api/v1/auth/login',
      { username: payload.email.trim(), password: payload.password },
      { skipAuth: true }
    );
    if (!tokenResponse?.access_token) throw new Error('تعذر تسجيل الدخول إلى الخادم.');
    apiClient.setToken(tokenResponse.access_token);
    try {
      const remoteUser = await apiClient.get<RemoteUser>('/api/v1/users/me');
      const user = mapRemoteUserToDomain(remoteUser);
      QudraStore.setUser(user);
      return user;
    } catch (error) {
      apiClient.clearToken();
      throw error;
    }
  },

  async verifyEmailToken(token: string): Promise<void> {
    await apiClient.post('/api/v1/auth/verify-email', { token }, { skipAuth: true });
    localStorage.removeItem(PENDING_EMAIL_KEY);
    localStorage.removeItem('qudra_verification_delivery_error');
  },

  async resendVerification(email: string): Promise<void> {
    await apiClient.post('/api/v1/auth/resend-verification', { email: email.trim() }, { skipAuth: true });
  },

  async requestPasswordReset(email: string): Promise<void> {
    await apiClient.post('/api/v1/auth/forgot-password', { email: email.trim() }, { skipAuth: true });
  },

  async resetPassword(token: string, newPassword: string): Promise<void> {
    await apiClient.post('/api/v1/auth/reset-password', { token, new_password: newPassword }, { skipAuth: true });
  },

  async completeBasicIdentity(data: { headline?: string; bio?: string; avatarUrl?: string }): Promise<User> {
    return QudraStore.updateUser(data);
  },

  async logout(): Promise<void> {
    apiClient.clearToken();
    const guestUser = QudraStore.getUser();
    QudraStore.setUser({ ...guestUser, id: 'guest_user', isEmailVerified: false, isOnboarded: false });
  },
};
