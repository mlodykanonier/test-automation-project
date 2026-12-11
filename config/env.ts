function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export const env = {
  baseUrl: requireEnv('BASE_URL'),
  resetToken: requireEnv('RESET_TOKEN'),
  testerPassword: requireEnv('TESTER_PASSWORD'),
};
