import {faker }from "@faker-js/faker"

export const signinData = {
    email: faker.internet.email(),
    password: faker.string.alphanumeric(8)
}