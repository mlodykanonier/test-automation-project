import { env } from '../config/env';
const PASSWORD_MAX_LENGTH = 128;

export const loginData = {
  testerEmail: (n: number): string => `tester-${n}@nutrilog.test`,
  validPassword: env.testerPassword,
  mismatchedPassword: '96fe5@!!3d12',
  shortPassword: 'D7c96ff',
  maxPassword: 'Ab1!'.repeat(PASSWORD_MAX_LENGTH / 4),
  tooLongPassword: 'Ab1!'.repeat(PASSWORD_MAX_LENGTH / 4) + 'Z',
  uniqueEmail: (): string =>
    `new-user-${Date.now()}-${Math.random().toString(36).slice(2, 8)}@nutrilog.test`,
} as const;
