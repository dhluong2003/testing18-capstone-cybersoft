import {test, expect} from "../fixtures/fixtures";
import { RoomPage } from "../pages/RoomPage";

test.describe('Room page', async () => {
    test.beforeEach(async ({roomPage}) => {
        await test.step("Mở trang home", async () => {
            await roomPage.open();
        })
    })
  
})
