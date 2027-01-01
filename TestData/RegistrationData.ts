import { RegistrationField } from '../Enums/RegistrationField';
import { Gender } from '../Enums/Gender';
import type { RegistrationFormData, RegistrationValidationScenario } from '../Types/RegistrationTypes';

export const validRegistration: RegistrationFormData = {
  Gender: Gender.Male,
  FirstName: 'Test',
  LastName: 'User',
  Email: 'test.user@example.com',
  Password: 'Testpass123',
  ConfirmPassword: 'Testpass123',
};

export const validationScenarios: RegistrationValidationScenario[] = [
  { name: 'requires first name', field: RegistrationField.FirstName, value: '', message: 'First name is required.' },
  { name: 'requires last name', field: RegistrationField.LastName, value: '', message: 'Last name is required.' },
  { name: 'requires email', field: RegistrationField.Email, value: '', message: 'Email is required.' },
  { name: 'validates email format', field: RegistrationField.Email, value: 'not-an-email', message: 'Wrong email' },
  { name: 'requires password', field: RegistrationField.Password, value: '', message: 'Password is required.' },
  {
    name: 'enforces the six-character password minimum',
    field: RegistrationField.Password,
    value: 'abc',
    message: 'The password should have at least 6 characters.',
  },
  {
    name: 'enforces the 999-character password maximum',
    field: RegistrationField.Password,
    value: 'a'.repeat(1000),
    message: 'The password should have at least 6 characters.',
  },
  { name: 'requires password confirmation', field: RegistrationField.ConfirmPassword, value: '', message: 'Password is required.' },
  {
    name: 'requires confirmation to match password',
    field: RegistrationField.ConfirmPassword,
    value: 'Differentpass123',
    message: 'The password and confirmation password do not match.',
  },
];
