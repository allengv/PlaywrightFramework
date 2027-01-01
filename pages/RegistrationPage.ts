import type { Locator, Page } from '@playwright/test';
import { RegistrationPageLocator } from '../locators/RegistrationPageLocator';
import { RegistrationField } from '../Enums/RegistrationField';
import { Gender } from '../Enums/Gender';
import type { RegistrationFieldValue, RegistrationFormData } from '../Types/RegistrationTypes';
import { step } from '../Utils/step';

export class RegistrationPage {
  constructor(private readonly page: Page) {
    this.page = page;
  }

  @step
  async openRegistrationPage(): Promise<void> {
    await this.page.goto('/register');
  }

  heading(): Locator {
    return this.page.getByRole(RegistrationPageLocator.HEADING_ROLE, {
      name: RegistrationPageLocator.HEADING_NAME,
    });
  }

  form(): Locator {
    return this.page.locator(RegistrationPageLocator.FORM);
  }

  verificationToken(): Locator {
    return this.page.locator(RegistrationPageLocator.VERIFICATION_TOKEN);
  }

  genderOption(gender: Gender): Locator {
    return this.page.locator(RegistrationPageLocator.genderOption(gender));
  }

  field(name: RegistrationFieldValue): Locator {
    return this.page.locator(RegistrationPageLocator.field(name));
  }

  @step
  async fillRegistrationForm(formData: RegistrationFormData): Promise<void> {
    await this.genderOption(formData.Gender).check();
    await this.field(RegistrationField.FirstName).fill(formData.FirstName);
    await this.field(RegistrationField.LastName).fill(formData.LastName);
    await this.field(RegistrationField.Email).fill(formData.Email);
    await this.field(RegistrationField.Password).fill(formData.Password);
    await this.field(RegistrationField.ConfirmPassword).fill(formData.ConfirmPassword);
  }


  @step
  async clickSubmit(): Promise<void> {
    await this.page.locator(RegistrationPageLocator.SUBMIT_BUTTON).click();
  }

  validationMessage(field: RegistrationFieldValue): Locator {
    return this.page.locator(RegistrationPageLocator.validationMessage(field));
  }
}
