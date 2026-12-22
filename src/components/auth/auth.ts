import {
  rawRequest,
  type IApiOptions,
  type IRequestOptions,
} from '../api/api.client';
import { createRequestScope } from '../api/request-scope';
import type { ICsrfService } from '../csrf/csrf';
import type { IEndImpersonationResult } from '../impersonation/impersonation-utils';
import {
  getAuthEndpointPath,
  requireIdentityHost,
  type IAuthConfig,
} from './auth-config';

/**
 * Prefix of the sessionStorage keys written by the former browser-only login
 * lockout (removed). Login lockout is enforced by the identity server only;
 * leftover keys are deleted once when the service is created.
 */
const LEGACY_LOCK_STORAGE_PREFIX = 'iam.mock.login_lockout';

/** Delete leftover keys of the former browser-only login lockout. Never throws. */
function clearLegacyLockoutKeys(): void {
  try {
    if (typeof sessionStorage === 'undefined') {
      return;
    }
    const keys: string[] = [];
    for (let i = 0; i < sessionStorage.length; i++) {
      const key = sessionStorage.key(i);
      if (key?.startsWith(LEGACY_LOCK_STORAGE_PREFIX)) {
        keys.push(key);
      }
    }
    keys.forEach((key) => sessionStorage.removeItem(key));
  } catch {
    // Storage not available (private mode, blocked site data): nothing to clean.
  }
}

/**
 * Unified login response. When MFA is required, only `mfa*` fields are set and
 * `accessToken` is absent. Once MFA is verified, `accessToken`/`expiresIn`/
 * `user` are populated and `mfaRequired` is false/absent.
 */
export type ILoginResponse = {
  accessToken?: string;
  refreshToken?: string;
  expiresIn?: number;
  user?: IAuthUser;

  mfaRequired?: boolean;
  mfaStep?: 'CHALLENGE' | 'ENROLL';
  mfaSessionId?: string;
  qrCodeUri?: string;
  secret?: string;

  passwordExpired?: boolean;
  changePasswordToken?: string;
  requiresV2Challenge?: boolean;
};

export type IMfaChallengeResponse = {
  accessToken: string;
  refreshToken?: string;
  expiresIn: number;
  user: IAuthUser;
};

export type IRefreshResponse = {
  accessToken: string;
  refreshToken?: string;
  expiresIn: number;
};

/** User claims decoded from the access token / returned by the backend. */
export type IAuthUser = {
  sub: string;
  email: string;
  name: string;
  roles: string[];
  userType: 'internal' | 'external';
};

export type IForgotPasswordResponse = {
  message: string;
  token?: string;
  link?: string;
};

export type IValidateResetTokenResponse = {
  valid: boolean;
  reason?: 'invalid' | 'expired' | 'used';
  email?: string;
};

export type IResetPasswordResponse = {
  success: boolean;
  message: string;
  reason?: 'invalid' | 'expired' | 'used' | 'history';
};

/**
 * Auth facade against the configured identity host (`api.identity`) - typically
 * a Mode-2 proxy (Keycloak is never exposed to the frontend) or an app's own
 * BFF. Endpoint paths are relative and come from `config.endpoints` (defaults
 * match the platform/BFF contract). MFA/password methods are identity-owner
 * routes and stay fixed.
 * React analog of the Angular `IAuthService`.
 */
export class IAuthService {
  private readonly config: IAuthConfig;
  private readonly csrf: ICsrfService;
  private readonly signal?: AbortSignal;

  constructor(config: IAuthConfig, csrf: ICsrfService, signal?: AbortSignal) {
    this.config = config;
    this.csrf = csrf;
    this.signal = signal;
    clearLegacyLockoutKeys();
  }

  private request<T>(
    path: string,
    options: IRequestOptions & { responseType?: 'json' }
  ): Promise<T> {
    const scope = createRequestScope(options.timeoutMs, [
      this.signal,
      options.signal,
    ]);
    return rawRequest<T>(this.identityUrl, path, this.csrf, {
      ...options,
      signal: scope.signal,
    }).finally(() => scope.dispose());
  }

  private get identityUrl(): string {
    return requireIdentityHost(this.config);
  }

  /**
   * Log in against the identity host. Failed-login lockout is enforced by the
   * server only: a locked account answers 423 with `retryAfter` (seconds) in
   * the body, which is passed through unchanged.
   */
  login(
    username: string,
    password: string,
    recaptchaToken?: string,
    isChallengeResponse?: boolean
  ): Promise<ILoginResponse> {
    return this.request<ILoginResponse>(
      getAuthEndpointPath(this.config, 'login'),
      {
        method: 'POST',
        body: {
          username,
          password,
          recaptchaToken,
          isChallengeResponse: isChallengeResponse ?? false,
        },
      }
    );
  }

  endImpersonation(
    signal?: AbortSignal
  ): Promise<IEndImpersonationResult | null> {
    return this.request(getAuthEndpointPath(this.config, 'impersonationEnd'), {
      method: 'POST',
      body: {},
      signal,
    });
  }

  /** Silently refresh the access token via the HttpOnly session cookie. */
  refresh(
    options: Pick<IApiOptions, 'signal' | 'timeoutMs'> = {}
  ): Promise<IRefreshResponse> {
    return this.request<IRefreshResponse>(
      getAuthEndpointPath(this.config, 'refresh'),
      {
        method: 'POST',
        body: {},
        ...options,
      }
    );
  }

  /** Clear the server-side session and expire the HttpOnly session cookie. */
  async logout(refreshToken?: string): Promise<void> {
    await this.request<{ ok: boolean }>(
      getAuthEndpointPath(this.config, 'logout'),
      {
        method: 'POST',
        body: { refreshToken },
      }
    );
  }

  /** Exchange a short-lived `at=` auth token for a full session (cross-app handoff). */
  exchangeAuthToken(authToken: string): Promise<ILoginResponse> {
    return this.request<ILoginResponse>(
      getAuthEndpointPath(this.config, 'exchange'),
      {
        method: 'POST',
        body: {},
        headers: { Authorization: authToken },
      }
    );
  }

  /** Verify the MFA TOTP code during a login challenge. */
  verifyMfaChallenge(
    mfaSessionId: string,
    totpCode: string
  ): Promise<IMfaChallengeResponse> {
    return this.request<IMfaChallengeResponse>('/auth/mfa/verify', {
      method: 'POST',
      body: { mfaSessionId, totpCode },
    });
  }

  /** Verify the TOTP code during first-time MFA enrollment (forced at login). */
  verifyMfaEnroll(
    mfaSessionId: string,
    totpCode: string
  ): Promise<IMfaChallengeResponse> {
    return this.request<IMfaChallengeResponse>('/auth/mfa/enroll/verify', {
      method: 'POST',
      body: { mfaSessionId, totpCode },
    });
  }

  /** Self-service MFA — check enrollment status (`GET /profile/mfa`). */
  selfServiceGetStatus(): Promise<{
    enrolled: boolean;
    createdAt?: string;
    lastUsedAt?: string;
  }> {
    return this.request<{
      enrolled: boolean;
      createdAt?: string;
      lastUsedAt?: string;
    }>('/profile/mfa', { method: 'GET' });
  }

  /** Self-service MFA — initiate enrollment to get the QR & session id (`POST /profile/mfa/enroll`). */
  selfServiceEnrollInitiate(): Promise<{
    qrCodeUri: string;
    secret: string;
    enrollmentSessionId: string;
  }> {
    return this.request<{
      qrCodeUri: string;
      secret: string;
      enrollmentSessionId: string;
    }>('/profile/mfa/enroll', { method: 'POST', body: {} });
  }

  /** Self-service MFA — verify OTP and complete enrollment (`POST /profile/mfa/enroll/verify`). */
  async selfServiceEnrollVerify(
    enrollmentSessionId: string,
    totpCode: string
  ): Promise<void> {
    await this.request<{ ok: boolean }>('/profile/mfa/enroll/verify', {
      method: 'POST',
      body: { enrollmentSessionId, totpCode },
    });
  }

  /** Self-service reset (un-enroll) MFA for the current user — requires password (`DELETE /profile/mfa`). */
  async selfServiceResetMfa(userSub: string, password: string): Promise<void> {
    await this.request<{ ok: boolean }>('/profile/mfa', {
      method: 'DELETE',
      body: { password, userSub },
    });
  }

  /**
   * Change password when it has expired (forced change flow). Uses a short-lived
   * `changePasswordToken` (10 min, scope `change_password_only`) as the Bearer
   * header. Backend returns a full accessToken on success so the user continues
   * seamlessly without re-login.
   */
  changePassword(
    changePasswordToken: string,
    newPassword: string,
    confirmPassword: string
  ): Promise<{
    success: boolean;
    accessToken?: string;
    refreshToken?: string;
    expiresIn?: number;
  }> {
    return this.request<{
      success: boolean;
      accessToken?: string;
      refreshToken?: string;
      expiresIn?: number;
    }>('/auth/change-password', {
      method: 'POST',
      body: { newPassword, confirmPassword },
      headers: { Authorization: `Bearer ${changePasswordToken}` },
    });
  }

  /** Request a password-reset link via email or WhatsApp (`POST /auth/forgot-password`). */
  forgotPassword(
    identifier: string,
    mode: 'email' | 'whatsapp'
  ): Promise<IForgotPasswordResponse> {
    return this.request<IForgotPasswordResponse>('/auth/forgot-password', {
      method: 'POST',
      body: { identifier, method: mode },
    });
  }

  /** Validate a reset token before showing the reset form (`GET /auth/reset-password/validate`). */
  validateResetToken(token: string): Promise<IValidateResetTokenResponse> {
    return this.request<IValidateResetTokenResponse>(
      '/auth/reset-password/validate',
      {
        method: 'GET',
        params: { token },
      }
    );
  }

  /** Submit a new password using the reset token (`POST /auth/reset-password`). */
  resetPassword(
    token: string,
    newPassword: string,
    confirmPassword: string
  ): Promise<IResetPasswordResponse> {
    return this.request<IResetPasswordResponse>('/auth/reset-password', {
      method: 'POST',
      body: { token, newPassword, confirmPassword },
    });
  }
}
