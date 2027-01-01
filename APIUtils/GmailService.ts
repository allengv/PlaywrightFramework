import nodemailer from 'nodemailer';
import type { EmailDeliveryResult, EmailReportConfig } from '../Types/EmailReport';

export async function sendGmail(
  config: EmailReportConfig,
  subject: string,
  html: string,
): Promise<EmailDeliveryResult> {
  const transport = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: config.user, pass: config.appPassword },
    connectionTimeout: 15_000,
    greetingTimeout: 10_000,
    socketTimeout: 30_000,
  });
  const delivery = await transport.sendMail({
    from: config.user,
    to: config.recipient,
    subject,
    html,
  });
  return {
    accepted: delivery.accepted.length,
    rejected: delivery.rejected,
  };
}
