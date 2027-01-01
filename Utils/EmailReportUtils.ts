import type {
  FullConfig,
  FullResult,
  Suite,
  TestCase,
  TestError,
  TestResult,
} from '@playwright/test/reporter';
import type {
  EmailReport,
  EmailReportConfig,
  EmailTestResult,
} from '../Types/EmailReport';
import { EmailTestStatus } from '../Enums/EmailTestStatus';

export function isTestListing(
  status: FullResult['status'],
  tests: ReadonlyArray<{ results: readonly unknown[] }>,
): boolean {
  return status === 'passed' && tests.length > 0 && tests.every((test) => test.results.length === 0);
}

export function classifyTest(
  outcome: ReturnType<TestCase['outcome']>,
  lastStatus: TestResult['status'] | undefined,
  expectedStatus: TestCase['expectedStatus'],
): EmailTestStatus {
  if (!lastStatus) return EmailTestStatus.NotRun;
  if (lastStatus === 'interrupted') return EmailTestStatus.Interrupted;
  if (outcome === 'skipped') return EmailTestStatus.Skipped;
  if (outcome === 'flaky') return EmailTestStatus.Flaky;
  if (outcome === 'unexpected') return EmailTestStatus.Failed;
  if (expectedStatus === 'failed') return EmailTestStatus.ExpectedFailure;
  return EmailTestStatus.Passed;
}

export function errorText(error: TestError): string {
  return error.message || error.value || error.stack || 'No error details were provided.';
}

export function toEmailTestResult(test: TestCase): EmailTestResult {
  const lastResult = test.results[test.results.length - 1];
  const status = classifyTest(test.outcome(), lastResult?.status, test.expectedStatus);
  let details = '';
  if (status === EmailTestStatus.Failed || status === EmailTestStatus.Interrupted) {
    details = lastResult?.errors.map(errorText).join('\n\n') || 'No failure details were provided.';
  } else if (status === EmailTestStatus.Flaky) {
    details = `Passed after ${test.results.length - 1} ${test.results.length === 2 ? 'retry' : 'retries'}.`;
  } else if (status === EmailTestStatus.Skipped) {
    details = test.annotations.find((annotation) =>
      annotation.type === 'skip' || annotation.type === 'fixme',
    )?.description || '';
  }
  return {
    name: test.titlePath().slice(2).filter(Boolean).join(' › '),
    project: test.parent.project()?.name || 'Unnamed project',
    status,
    duration: test.results.reduce((total, result) => total + result.duration, 0),
    details,
  };
}

export function safeUrl(value: string): string {
  try {
    const url = new URL(value);
    url.username = '';
    url.password = '';
    url.search = '';
    url.hash = '';
    return url.toString();
  } catch {
    return 'Invalid configured URL';
  }
}

export function buildEmailReport(
  config: EmailReportConfig,
  fullResult: FullResult,
  suite: Suite,
  playwrightConfig: FullConfig,
  errors: string[],
): EmailReport {
  const tests = suite.allTests();
  const projectNames = [...new Set(tests
    .map((test) => test.parent.project()?.name)
    .filter((name): name is string => !!name))];
  const projects = playwrightConfig.projects
    .filter((project) => projectNames.includes(project.name));
  return {
    suite: config.suite,
    environment: config.environment,
    applicationUrls: [...new Set(projects
      .map((project) => project.use.baseURL)
      .filter((url): url is string => typeof url === 'string')
      .map(safeUrl))],
    projects: projectNames,
    startTime: fullResult.startTime,
    duration: fullResult.duration,
    status: fullResult.status,
    tests: tests.map(toEmailTestResult),
    errors,
  };
}
