import { test as base} from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { RoomPage } from "../pages/RoomPage";
import { SigninPage } from "../pages/SigninPage";
import { RegisterPage } from "../pages/RegisterPage";

type Fixtures = {
    homePage: HomePage,
    roomPage: RoomPage,
    signinPage: SigninPage,
    registerPage: RegisterPage
}

export const test = base.extend<Fixtures>({
    homePage: async ({page}, use) => {
        await use(new HomePage(page))
    },
    signinPage: async ({page}, use) => {
        await use (new SigninPage(page))
    },
    registerPage: async ({page}, use) => {
        await use (new RegisterPage(page))
    },
    roomPage: async ({page}, use) => {
        await use (new RoomPage(page))
    }
})

export { expect } from "@playwright/test"