import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { rawRequest } from '../api/api.client';
import type { ICsrfService } from '../csrf/csrf';
import { IAuthService, type ILoginResponse } from './auth';
import { getAuthEndpointPath, resolveIAuthConfig } from './auth-config';

vi.mock('../api/api.client', () => ({ rawRequest: vi.fn() }));

const rawRequestMock = vi.mocked(rawRequest);

const config = resolveIAuthConfig({
  api: { identity: 'https://app.example.com/api' },
  signinUrl: 'https://app.example.com/api/auth/login',
});
const csrf = {} as ICsrfService;

const LEGACY_KEY_PREFIX = 'iam.mock.login_lockout';

function createService(): IAuthService {
  return new IAuthService(config, csrf);
}

async function loginError(
  service: IAuthService,
  username: string
): Promise<unknown> {
  try {
    await service.login(username, 'wrong-password');
  } catch (err) {
    return err;
  }
  throw new Error('login() was expected to fail');
}

describe('IAuthService', () => {
  beforeEach(() => {
    sessionStorage.clear();
    rawRequestMock.mockReset();
  });

  afterEach(() => {
    sessionStorage.clear();
    vi.restoreAllMocks();
  });

  describe('login', () => {
    it('posts the credentials to the configured login endpoint', async () => {
      const response: ILoginResponse = { accessToken: 'token', expiresIn: 300 };
      rawRequestMock.mockResolvedValue(response);
      const service = createService();

      const result = await service.login('Alice', 'secret', 'captcha');

      expect(result).toEqual(response);
      expect(rawRequestMock).toHaveBeenCalledTimes(1);
      const [baseUrl, path, csrfArg, options] = rawRequestMock.mock.calls[0];
      expect(baseUrl).toBe('https://app.example.com/api');
      expect(path).toBe(getAuthEndpointPath(config, 'login'));
      expect(csrfArg).toBe(csrf);
      expect(options).toMatchObject({
        method: 'POST',
        body: {
          username: 'Alice',
          password: 'secret',
          recaptchaToken: 'captcha',
          isChallengeResponse: false,
        },
      });
    });

    it('keeps calling the server after many failed logins (no browser-side lockout)', async () => {
      const unauthorized = { status: 401, message: 'Invalid username or password' };
      rawRequestMock.mockRejectedValue(unauthorized);
      const service = createService();

      for (let attempt = 1; attempt <= 8; attempt++) {
        expect(await loginError(service, 'alice')).toBe(unauthorized);
      }

      expect(rawRequestMock).toHaveBeenCalledTimes(8);
      expect(
        Object.keys(sessionStorage).some((k) => k.startsWith(LEGACY_KEY_PREFIX))
      ).toBe(false);
    });

    it('passes a server 423 with retryAfter through unchanged', async () => {
      const locked = { status: 423, message: 'Account locked', retryAfter: 600 };
      rawRequestMock.mockRejectedValue(locked);
      const service = createService();

      expect(await loginError(service, 'alice')).toBe(locked);
    });

    it('does not block a username that has a leftover legacy lock', async () => {
      sessionStorage.setItem(
        `${LEGACY_KEY_PREFIX}_alice`,
        JSON.stringify({
          attempts: 0,
          lockedUntil: Date.now() + 60_000,
          lastAttemptAt: Date.now(),
        })
      );
      rawRequestMock.mockResolvedValue({ accessToken: 'token' });
      const service = createService();

      await service.login('alice', 'secret');

      expect(rawRequestMock).toHaveBeenCalledTimes(1);
    });
  });

  describe('legacy lockout clean-up', () => {
    it('removes every leftover legacy lockout key when created and keeps other keys', () => {
      sessionStorage.setItem(`${LEGACY_KEY_PREFIX}_alice`, '{}');
      sessionStorage.setItem(`${LEGACY_KEY_PREFIX}_bob`, '{}');
      sessionStorage.setItem('other.key', 'keep');

      createService();

      expect(sessionStorage.getItem(`${LEGACY_KEY_PREFIX}_alice`)).toBeNull();
      expect(sessionStorage.getItem(`${LEGACY_KEY_PREFIX}_bob`)).toBeNull();
      expect(sessionStorage.getItem('other.key')).toBe('keep');
    });

    it('does not throw when sessionStorage is not usable', () => {
      vi.spyOn(Storage.prototype, 'key').mockImplementation(() => {
        throw new Error('SecurityError');
      });
      sessionStorage.setItem(`${LEGACY_KEY_PREFIX}_alice`, '{}');

      expect(() => createService()).not.toThrow();
    });
  });
});
