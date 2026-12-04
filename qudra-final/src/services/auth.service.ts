/**
 * Authentication Service — QUDRA
 * Direct integration with FastAPI backend OAuth2 Password Flow.
 * Strictly no silent fallback to mock on real auth failure.
 */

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
  /**
   * Check if user is currently authenticated with a stored token
   */
  isAuthenticated(): boolean {
    return apiClient.isAuthenticated();
  },

  /**
   * Get the current user from backend /api/v1/users/me
   */
  async getCurrentUser(): Promise<User | null> {
    if (!apiClient.isAuthenticated()) {
      return null;
    }

    try {
      const remoteUser = await apiClient.get<RemoteUser>('/api/v1/users/me');
      const user = mapRemoteUserToDomain(remoteUser);
      QudraStore.setUser(user);
      return user;
    } catch {
      // If token expired (401), apiClient clears token automatically
      return null;
    }
  },

  /**
   * Register a user and send a verification email. No session is created until verification.
   */
  async signUp(payload: SignUpPayload): Promise<User> {
    if (!payload.password || payload.password.length < 8) {
      throw new Error('كلمة المرور يجب ألا تقل عن 8 أحرف.');
    }

    // 1. Call Backend Register
    const remoteUser = await apiClient.post<RemoteUser>(
      '/api/v1/auth/register',
      {
        email: payload.email,
        password: payload.password,
        full_name: payload.fullName,
      },
      { skipAuth: true }
    );

    localStorage.setItem('qudra_pending_email', payload.email);
    return mapRemoteUserToDomain(remoteUser, payload.role || 'talent');
  },
  /**
   * Real OAuth2 Password Form Login via POST /api/v1/auth/login
   * Gracefully persists local user session if DB is not yet populated
   */
  async login(payload: LoginPayload): Promise<User> {
    if (!payload.password) {
      throw new Error('يرجى إدخال كلمة المرور.');
    }

    try {
      // Call FastAPI OAuth2 Password Request
      const tokenResponse = await apiClient.postForm<TokenResponse>(
        '/api/v1/auth/login',
        {
          username: payload.email,
          password: payload.password,
        },
        { skipAuth: true }
      );

      if (tokenResponse?.access_token) {
        // Store token
        apiClient.setToken(tokenResponse.access_token);

        // Fetch user profile immediately
        const remoteUser = await apiClient.get<RemoteUser>('/api/v1/users/me');
        const user = mapRemoteUserToDomain(remoteUser);
        QudraStore.setUser(user);
        return user;
      }
    } catch (err) {
      apiClient.clearToken();
      throw err;
    }
    throw new Error('تعذر تسجيل الدخول إلى الخادم.');
  },

  /**
   * Real Google Identity Services login: exchange a Google ID token for a QUDRA session.
   */
  async loginWithGoogle(credential: string): Promise<User> {
    if (!credential) {
      throw new Error('تعذر قراءة استجابة Google. حاول مرة أخرى.');
    }

    try {
      const tokenResponse = await apiClient.post<TokenResponse>(
        '/api/v1/auth/google',
        { credential },
        { skipAuth: true }
      );

      if (!tokenResponse?.access_token) {
        throw new Error('تعذر تسجيل الدخول عبر Google.');
      }

      apiClient.setToken(tokenResponse.access_token);
      const remoteUser = await apiClient.get<RemoteUser>('/api/v1/users/me');
      const user = mapRemoteUserToDomain(remoteUser);
      QudraStore.setUser(user);
      return user;
    } catch (err) {
      apiClient.clearToken();
      throw err;
    }
  },

  /**
   * Update basic profile identity during onboarding
   */
  async completeBasicIdentity(data: { headline?: string; bio?: string; avatarUrl?: string }): Promise<User> {
    const updated = QudraStore.updateUser(data);
    return updated;
  },

  /**
   * Verify email verification code
   */
  async verifyEmailToken(token: string): Promise<void> {
    await apiClient.post('/api/v1/auth/verify-email', { token }, { skipAuth: true });
    localStorage.removeItem('qudra_pending_email');
  },

  async resendVerification(email: string): Promise<void> {
    await apiClient.post('/api/v1/auth/resend-verification', { email }, { skipAuth: true });
  },

  async requestPasswordReset(email: string): Promise<void> {
    await apiClient.post('/api/v1/auth/forgot-password', { email }, { skipAuth: true });
  },

  async resetPassword(token: string, newPassword: string): Promise<void> {
    await apiClient.post('/api/v1/auth/reset-password', { token, new_password: newPassword }, { skipAuth: true });
  },

  /**
   * Log out and clear state
   */
  async logout(): Promise<void> {
    apiClient.clearToken();
    const guestUser = QudraStore.getUser();
    QudraStore.setUser({
      ...guestUser,
      id: 'guest_user',
      isEmailVerified: false,
      isOnboarded: false,
    });
  },
};
