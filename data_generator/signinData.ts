import {faker }from "@faker-js/faker"

export const signinData = {
  unknownAccount: () => ({
    email: `qa-${faker.string.uuid()}@example.com`,
    password: faker.string.alphanumeric(8),
  }),
  wrongPassword: (registeredEmail: string) => ({
    email: registeredEmail,
    password: faker.string.alphanumeric(8),
  }),
};