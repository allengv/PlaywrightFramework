import { expect, test as base } from '@playwright/test';
import { randomUser } from '../../Utils/FakerUtils';
import { getToken, registerUser } from '../../APIUtils/APIs';
import { createPages } from '../../pages/PageFactory';
import type { Fixtures } from '../../Types/Fixtures';

const baseUrl = 'https://demowebshop.tricentis.com';

export const test = base.extend<Fixtures>({
  registeredUser: async ({ request }, use) => {
    const user = randomUser();
    const token = await getToken(request, `${baseUrl}/register`);

    const responseStatus = await registerUser(
      request,
      `${baseUrl}/register`,
      user,
      token,
    );

    expect(responseStatus).toBe(302);

    await use(user);
  },


  pages: async ({ page }, use) => {
    const mypage = createPages(page);
    console.log('Pages created:', mypage);
    await use(mypage);
  },
});






