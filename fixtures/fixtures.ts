import { test as base} from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { RoomPage } from "../pages/RoomPage";
import { SigninPage } from "../pages/SigninPage";

type Fixtures = {
    homePage: HomePage,
    roomPage: RoomPage,
    signinPage: SigninPage
}

export const test = base.extend<Fixtures>({
    homePage: async ({page}, use) => {
        await use(new HomePage(page))
    },
    signinPage: async ({page}, use) => {
        await use (new SigninPage(page))
    }
})

export { expect } from "@playwright/test"