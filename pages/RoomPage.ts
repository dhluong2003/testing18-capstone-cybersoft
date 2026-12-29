import { Page, Locator } from "@playwright/test";
import { BasePage } from "./base/BasePage";

export class RoomPage extends BasePage{
    readonly START_DATE_SELECTOR: Locator;
    readonly END_DATE_SELECTOR: Locator;
    readonly ROOM_IMAGE: Locator;
    readonly FACILITIES: Locator;
    constructor(page: Page){
        super(page);
    }

    open = async(): Promise<void>{
        await this.page.goto("http://demo5.cybersoft.edu.vn/");
    }
}