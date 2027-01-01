import type { FullConfig, FullResult, Reporter, Suite, TestError } from '@playwright/test/reporter';
import { sendGmail } from '../APIUtils/GmailService';
import {
  buildEmailReport,
  errorText,
  isTestListing,
} from '../Utils/EmailReportUtils';
import { readEmailReportConfig, validateEmailReportConfig } from '../Utils/EmailConfig';
import { buildEmail } from '../Utils/EmailTemplate';

export default class EmailReporter implements Reporter {
  private suite?: Suite;
  private config?: FullConfig;
  private readonly errors: string[] = [];

  onBegin(config: FullConfig, suite: Suite): void {
    this.config = config;
    this.suite = suite;
  }

  onError(error: TestError): void {
    this.errors.push(errorText(error));
  }

  async onEnd(result: FullResult): Promise<void> {
    try {
      const config = readEmailReportConfig();
      if (!config.enabled) return;
      if (!this.suite || !this.config) {
        console.error('Email report not sent: Playwright suite or configuration unavailable.');
        return;
      }
      if (isTestListing(result.status, this.suite.allTests())) return;
      const configError = validateEmailReportConfig(config);
      if (configError) {
        console.error(`Email report not sent: ${configError}`);
        return;
      }
      const report = buildEmailReport(
        config,
        result,
        this.suite,
        this.config,
        this.errors,
      );
      const email = buildEmail(report);
      const delivery = await sendGmail(config, email.subject, email.html);
      if (delivery.rejected.length) {
        console.error(`Email report delivery rejected ${delivery.rejected.length} recipient(s).`);
      } else {
        console.log('Email report sent.');
      }
    } catch (error) {
      console.error('Email report could not be sent:', error instanceof Error ? error.message : String(error));
    }
  }
}
