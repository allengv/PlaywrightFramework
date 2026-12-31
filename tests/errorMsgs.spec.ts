import { expect } from '@playwright/test';
import { test } from './fixtures/fixtures';
import { validRegistration, validationScenarios } from '../TestData/RegistrationData';


test('POM: check registration validation scenarios', async ({ page, pages }) => {

  for (const scenario of validationScenarios) {
    await test.step(scenario.name, async () => {
      await pages.registrationPage.openRegistrationPage();
      const formData = { ...validRegistration };
      formData[scenario.field] = scenario.value;
      await pages.registrationPage.fillRegistrationForm(formData);
      await pages.registrationPage.clickSubmit();
      await expect(pages.registrationPage.validationMessage(scenario.field)).toHaveText(scenario.message);
    });
  }
});



