import type { EmailTestStatus } from '../Enums/EmailTestStatus';

export type EmailTestResult = {
  name: string;
  project: string;
  status: EmailTestStatus;
  duration: number;
  details: string;
};

export type EmailReport = {
  suite: string;
  environment: string;
  applicationUrls: string[];
  projects: string[];
  startTime: Date;
  duration: number;
  status: string;
  tests: EmailTestResult[];
  errors: string[];
};

export type EmailReportConfig = {
  enabled: boolean;
  suite: string;
  environment: string;
  user: string;
  appPassword: string;
  recipient: string;
};

export type EmailDeliveryResult = {
  accepted: number;
  rejected: string[];
};
