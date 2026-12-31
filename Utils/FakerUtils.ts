
import { fakerEN_CA as faker } from '@faker-js/faker';
import type { User } from '../Types/User';

export function randomUser(): User {
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: `api-${faker.string.uuid()}@example.com`,
    password: faker.internet.password({ length: 12 }),
  };
}