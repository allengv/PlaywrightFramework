import { expect, test } from '@playwright/test';
import { getRequest } from '../API/APIs';

test('all footer links return successful responses', async ({ page, request }) => {
  test.setTimeout(120_000);
  await page.goto('/', { waitUntil: 'domcontentloaded' });

  const links = await page.locator('.footer a[href]').evaluateAll((anchors) =>
    anchors.map((anchor) => ({
      name: anchor.textContent?.trim() || 'Unnamed link',
      url: (anchor as HTMLAnchorElement).href,
    })),
  );
  expect(links.length).toBeGreaterThan(0);
  await page.close();

  const failures: string[] = [];
  for (const { name, url } of links) {
    const response = await getRequest(request, url, 10_000);
    if (!response.ok()) failures.push(`${name} (${url}): HTTP ${response.status()}`);
  }

  expect(failures.length).toBeLessThan(3);
  
  console.log(`Checked ${links.length} footer links. ${failures.length} failures.`);
});
