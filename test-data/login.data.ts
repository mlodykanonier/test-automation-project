import { env } from '../config/env';
const PASSWORD_MAX_LENGTH = 128;

export const loginData = {
  validEmail: 'tester-1@nutrilog.test',
  observerEmail: 'tester-2@nutrilog.test',
  validPassword: env.testerPassword,
  mismatchedPassword: 'D7c96fe5@',
  shortPassword: 'D7c96ff',
  maxPassword: 'Ab1!'.repeat(PASSWORD_MAX_LENGTH / 4),
  tooLongPassword: 'Ab1!'.repeat(PASSWORD_MAX_LENGTH / 4) + 'Z',
  uniqueEmail: (): string =>
    `new-user-${Date.now()}-${Math.random().toString(36).slice(2, 8)}@nutrilog.test`,
} as const;
