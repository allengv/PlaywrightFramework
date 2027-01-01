
import { expect } from '@playwright/test';
import { test } from './fixtures/fixtures';
import { RegistrationField } from '../Enums/RegistrationField';
import { Gender } from '../Enums/Gender';

test('POM: verify registration form controls', async ({ pages }) => {
  await pages.registrationPage.openRegistrationPage();
  await expect(pages.registrationPage.heading()).toBeVisible();
  await expect(pages.registrationPage.form()).toBeVisible();
  await expect(pages.registrationPage.verificationToken()).toHaveValue(/\S+/);
  await expect(pages.registrationPage.genderOption(Gender.Male)).toBeVisible();
  await expect(pages.registrationPage.genderOption(Gender.Female)).toBeVisible();
  for (const field of Object.values(RegistrationField)) {
    await expect(pages.registrationPage.field(field)).toBeVisible();
  }
});