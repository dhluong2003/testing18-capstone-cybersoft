import { test as base} from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { RoomPage } from "../pages/RoomPage";

type Fixtures = {
    homePage: HomePage,
    roomPage: RoomPage
}

export const test = base.extend<Fixtures>({
    homePage: async ({page}, use) => {
        await use(new HomePage(page))
    }
})

export { expect } from "@playwright/test"