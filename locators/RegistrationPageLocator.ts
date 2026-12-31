export class RegistrationPageLocator {
  static HEADING_ROLE = 'heading' as const;
  static HEADING_NAME = 'Register';
  static FORM = 'form[action="/register"][method="post"]';
  static VERIFICATION_TOKEN = 'input[name="__RequestVerificationToken"]';
  static MALE_GENDER = '#gender-male';
  static FEMALE_GENDER = '#gender-female';
  static SUBMIT_BUTTON = '#register-button';

  static genderOption(gender: 'M' | 'F'): string {
    return gender === 'M' ? this.MALE_GENDER : this.FEMALE_GENDER;
  }

  static field(name: string): string {
    return `#${name}`;
  }

  static validationMessage(field: string): string {
    return `[data-valmsg-for="${field}"]`;
  }
}
