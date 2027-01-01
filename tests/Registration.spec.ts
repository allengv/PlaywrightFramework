import { expect, test, type Page } from '@playwright/test';

type RegistrationFormData = {
  Gender: 'M' | 'F';
  FirstName: string;
  LastName: string;
  Email: string;
  Password: string;
  ConfirmPassword: string;
};

type ValidationScenario = {
  name: string;
  field: keyof Omit<RegistrationFormData, 'Gender'>;
  value: string;
  message: string;
};

const validRegistration: RegistrationFormData = {
  Gender: 'M',
  FirstName: 'Test',
  LastName: 'User',
  Email: 'test.user@example.com',
  Password: 'Testpass123',
  ConfirmPassword: 'Testpass123',
};

const validationScenarios: ValidationScenario[] = [
  {
    name: 'requires first name',
    field: 'FirstName',
    value: '',
    message: 'First name is required.',
  },
  {
    name: 'requires last name',
    field: 'LastName',
    value: '',
    message: 'Last name is required.',
  },
  {
    name: 'requires email',
    field: 'Email',
    value: '',
    message: 'Email is required.',
  },
  {
    name: 'validates email format',
    field: 'Email',
    value: 'not-an-email',
    message: 'Wrong email',
  },
  {
    name: 'requires password',
    field: 'Password',
    value: '',
    message: 'Password is required.',
  },
  {
    name: 'enforces the six-character password minimum',
    field: 'Password',
    value: 'abc',
    message: 'The password should have at least 6 characters.',
  },
  {
    name: 'enforces the 999-character password maximum',
    field: 'Password',
    value: 'a'.repeat(1000),
    message: 'The password should have at least 6 characters.',
  },
  {
    name: 'requires password confirmation',
    field: 'ConfirmPassword',
    value: '',
    message: 'Password is required.',
  },
  {
    name: 'requires confirmation to match password',
    field: 'ConfirmPassword',
    value: 'Differentpass123',
    message: 'The password and confirmation password do not match.',
  },
];

test.describe('Registration form', () => {
  test('shows the registration form and required controls', async ({ page }) => {
    await page.goto('/register');

    await expect(page.getByRole('heading', { name: 'Register' })).toBeVisible();
    await expect(page.locator('form[action="/register"][method="post"]')).toBeVisible();
    await expect(page.locator('input[name="__RequestVerificationToken"]')).toHaveValue(/\S+/);
    await expect(page.getByRole('radio', { name: 'Male', exact: true })).toBeVisible();
    await expect(page.getByRole('radio', { name: 'Female', exact: true })).toBeVisible();
    await expect(page.locator('#FirstName')).toBeVisible();
    await expect(page.locator('#LastName')).toBeVisible();
    await expect(page.locator('#Email')).toBeVisible();
    await expect(page.locator('#Password')).toBeVisible();
    await expect(page.locator('#ConfirmPassword')).toBeVisible();
  });

  test('checks every validation scenario', async ({ page }) => {
    for (const scenario of validationScenarios) {
      await test.step(scenario.name, async () => {
        await page.goto('/register');
        const formData = { ...validRegistration };
        formData[scenario.field] = scenario.value;

        await fillRegistrationForm(page, formData);
        await page.locator('#register-button').click();
        await expect(page.locator(`[data-valmsg-for="${scenario.field}"]`)).toHaveText(
          scenario.message,
        );
      });
    }
  });
});

async function fillRegistrationForm(
  page: Page,
  formData: RegistrationFormData,
): Promise<void> {
  await page.locator(formData.Gender === 'M' ? '#gender-male' : '#gender-female').check();
  await page.locator('#FirstName').fill(formData.FirstName);
  await page.locator('#LastName').fill(formData.LastName);
  await page.locator('#Email').fill(formData.Email);
  await page.locator('#Password').fill(formData.Password);
  await page.locator('#ConfirmPassword').fill(formData.ConfirmPassword);
}
