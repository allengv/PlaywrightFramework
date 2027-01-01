import type { RegistrationField } from '../Enums/RegistrationField';
import type { Gender } from '../Enums/Gender';

export type RegistrationFormData = {
  Gender: Gender;
  FirstName: string;
  LastName: string;
  Email: string;
  Password: string;
  ConfirmPassword: string;
};

export type RegistrationFieldValue = `${RegistrationField}`;

export type RegistrationValidationScenario = {
  name: string;
  field: RegistrationFieldValue;
  value: string;
  message: string;
};
