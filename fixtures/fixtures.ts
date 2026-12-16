import { test as base, Fixtures} from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { RoomPage } from "../pages/RoomPage";

type Fixture = {
    homePage: HomePage,
    roomPage: RoomPage
}

const test = base.extend<Fixtures>{
    homePage: async ({page}, use) => {
        await use(new HomePage(page))
    }
}

export { expect } from "@playwright/test"