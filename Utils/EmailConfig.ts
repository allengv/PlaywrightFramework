import type { EmailReportConfig } from '../Types/EmailReport';

export function readEmailReportConfig(
  environment: NodeJS.ProcessEnv = process.env,
): EmailReportConfig {
  const flag = (environment.EMAIL_REPORT_ENABLED || 'false').trim().toLowerCase();
  if (flag !== 'true' && flag !== 'false') {
    throw new Error('EMAIL_REPORT_ENABLED must be true or false.');
  }
  return {
    enabled: flag === 'true',
    suite: environment.EMAIL_REPORT_SUITE?.trim() || 'Selected tests',
    environment: environment.EMAIL_REPORT_ENVIRONMENT?.trim() || 'Not specified',
    user: environment.GMAIL_USER?.trim() || '',
    appPassword: environment.GMAIL_APP_PASSWORD?.trim() || '',
    recipient: environment.EMAIL_REPORT_TO?.trim() || '',
  };
}

export function validateEmailReportConfig(
  config: EmailReportConfig,
): string | undefined {
  if (!config.enabled) return 'Email reporting is disabled.';
  if (!config.user || !config.appPassword || !config.recipient ||
      config.user === 'your-email@gmail.com' ||
      config.appPassword === 'your-app-password' ||
      config.recipient === 'recipient@example.com') {
    return 'Configure GMAIL_USER, GMAIL_APP_PASSWORD and EMAIL_REPORT_TO.';
  }
  return undefined;
}
