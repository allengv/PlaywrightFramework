import {test, expect} from '@playwright/test';

test('Validate Poll', async ({page})=>{
    await page.goto('');
    await page.locator('[value="Vote"]').click();
    page.waitForTimeout(2000);
    page.on('dialog', async dialog => {
        console.log(dialog.message());
        await dialog.accept();
    })
    await page.locator('#pollanswers-2').click();
    await page.locator('[value="Vote"]').click();
    await expect(page.locator('.poll-vote-error')).toHaveCSS('display', 'block', {
    timeout: 10000
});
    await expect(page.locator('.poll-vote-error')).toHaveCSS('display', 'none', {
    timeout: 10000
});

})