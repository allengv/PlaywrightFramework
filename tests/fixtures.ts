import { expect, test as base } from '@playwright/test';
import { User, randomUser } from '../Utils/FakerUtils';
import { getToken, registerUser } from '../API/APIs';

const baseUrl = 'https://demowebshop.tricentis.com';

export const registerTest = base.extend<{ registeredUser: User }>({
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
});
