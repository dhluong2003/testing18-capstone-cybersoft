import {faker }from "@faker-js/faker"

export const signinData = {
  getRandomEmail: () =>  faker.internet.email(),

  getRandomPassword: () => faker.string.alphanumeric(8),

  unknownAccount: () => ({
    email: `qa-${faker.string.uuid()}@example.com`,
    password: faker.string.alphanumeric(8),
  }),
  wrongPassword: (registeredEmail: string) => ({
    email: registeredEmail,
    password: faker.string.alphanumeric(8),
  }),


};