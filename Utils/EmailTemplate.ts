import { stripVTControlCharacters } from 'node:util';
import { EmailTestStatus } from '../Enums/EmailTestStatus';
import type { EmailReport } from '../Types/EmailReport';

const statuses: EmailTestStatus[] = [
  EmailTestStatus.Passed,
  EmailTestStatus.Failed,
  EmailTestStatus.Flaky,
  EmailTestStatus.Skipped,
  EmailTestStatus.ExpectedFailure,
  EmailTestStatus.Interrupted,
  EmailTestStatus.NotRun,
];

const colors: Record<EmailTestStatus, string> = {
  [EmailTestStatus.Passed]: '#15803d',
  [EmailTestStatus.Failed]: '#b91c1c',
  [EmailTestStatus.Flaky]: '#b45309',
  [EmailTestStatus.Skipped]: '#64748b',
  [EmailTestStatus.ExpectedFailure]: '#6d28d9',
  [EmailTestStatus.Interrupted]: '#9a3412',
  [EmailTestStatus.NotRun]: '#475569',
};

function escapeHtml(value: string): string {
  return stripVTControlCharacters(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character] ?? character);
}

function duration(milliseconds: number): string {
  return `${(milliseconds / 1000).toFixed(1)} s`;
}

export function summarizeResults(report: EmailReport): Record<EmailTestStatus, number> {
  const counts: Record<EmailTestStatus, number> = {
    [EmailTestStatus.Passed]: 0,
    [EmailTestStatus.Failed]: 0,
    [EmailTestStatus.Flaky]: 0,
    [EmailTestStatus.Skipped]: 0,
    [EmailTestStatus.ExpectedFailure]: 0,
    [EmailTestStatus.Interrupted]: 0,
    [EmailTestStatus.NotRun]: 0,
  };
  for (const result of report.tests) counts[result.status]++;
  return counts;
}

export function buildEmail(report: EmailReport): { subject: string; html: string } {
  const counts = summarizeResults(report);
  const order: EmailTestStatus[] = [
    EmailTestStatus.Failed,
    EmailTestStatus.Interrupted,
    EmailTestStatus.Flaky,
    EmailTestStatus.NotRun,
    EmailTestStatus.Skipped,
    EmailTestStatus.ExpectedFailure,
    EmailTestStatus.Passed,
  ];
  const rows = [...report.tests].sort(
    (first, second) => order.indexOf(first.status) - order.indexOf(second.status),
  );
  const cell = 'padding:10px 12px;border-bottom:1px solid #e2e8f0;text-align:left;vertical-align:top;';
  const metadata: [string, string][] = [
    ['Suite / selection', report.suite],
    ['Environment', report.environment],
    ['Application URL', report.applicationUrls.join(', ') || 'Not configured'],
    ['Projects / browsers', report.projects.join(', ') || 'None selected'],
    ['Started (UTC)', report.startTime.toISOString()],
    ['Duration', duration(report.duration)],
    ['Overall result', report.status],
  ];
  const summaryCells = statuses
    .filter((status) => counts[status] > 0 || [
      EmailTestStatus.Passed,
      EmailTestStatus.Failed,
      EmailTestStatus.Flaky,
      EmailTestStatus.Skipped,
    ].includes(status))
    .map((status) =>
      `<td style="padding:12px;border:1px solid #e2e8f0;text-align:center;"><strong style="font-size:20px;color:${colors[status]}">${counts[status]}</strong><br>${escapeHtml(status)}</td>`,
    )
    .join('');
  const testRows = rows.map((result, index) => {
    const background = index % 2 === 0 ? '#ffffff' : '#f8fafc';
    const detail = result.details
      ? `<br><span style="white-space:pre-wrap;overflow-wrap:anywhere;color:#475569;">${escapeHtml(result.details)}</span>`
      : '';
    return `<tr style="background:${background}"><td style="${cell}"><strong style="color:${colors[result.status]}">${escapeHtml(result.status)}</strong></td><td style="${cell}">${escapeHtml(result.name)}${detail}</td><td style="${cell}">${escapeHtml(result.project)}</td><td style="${cell}">${duration(result.duration)}</td></tr>`;
  }).join('');
  const errors = report.errors.length
    ? `<h2 style="font-size:18px;color:#b91c1c;">Run-level errors</h2>${report.errors.map((error) => `<pre style="white-space:pre-wrap;overflow-wrap:anywhere;background:#fef2f2;padding:12px;">${escapeHtml(error)}</pre>`).join('')}`
    : '';
  const html = `<!doctype html>
<html><body style="margin:0;padding:24px;background:#f1f5f9;font-family:Arial,sans-serif;color:#1e293b;">
<div style="max-width:900px;margin:auto;background:#ffffff;border:1px solid #e2e8f0;">
<div style="padding:24px;background:#172554;color:#ffffff;"><h1 style="margin:0;font-size:24px;">Automation execution report</h1><p style="margin:8px 0 0;">${escapeHtml(report.suite)} &middot; ${escapeHtml(report.environment)}</p></div>
<div style="padding:24px;">
<h2 style="font-size:18px;">Execution summary</h2>
<table style="border-collapse:collapse;width:100%;">${metadata.map(([label, value]) => `<tr><th style="${cell}width:180px;">${escapeHtml(label)}</th><td style="${cell}">${escapeHtml(value)}</td></tr>`).join('')}</table>
<h2 style="font-size:18px;">Test results &mdash; ${report.tests.length} total</h2>
<table style="border-collapse:collapse;width:100%;"><tr>${summaryCells}</tr></table>
${errors}
<h2 style="font-size:18px;">Test details</h2>
<table style="border-collapse:collapse;width:100%;font-size:14px;"><thead><tr style="background:#e2e8f0;"><th style="${cell}">Status</th><th style="${cell}">Test and details</th><th style="${cell}">Project</th><th style="${cell}">Duration</th></tr></thead><tbody>${testRows || `<tr><td colspan="4" style="${cell}">No tests were selected.</td></tr>`}</tbody></table>
<p style="font-size:12px;color:#64748b;">Test durations include all attempts. Flaky tests passed after a retry. The detailed Playwright HTML report is available separately.</p>
</div></div></body></html>`;
  const subject = `Automation results | ${report.suite} | ${report.environment} | ${report.status} | ${counts.failed} failed`
    .replace(/[\r\n]+/g, ' ');
  return { subject, html };
}
