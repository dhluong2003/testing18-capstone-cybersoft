import { Page, Locator } from "@playwright/test";
import { BasePage } from "./base/BasePage";

export class RoomPage extends BasePage{
    readonly START_DATE_SELECTOR: Locator;
    readonly END_DATE_SELECTOR: Locator;
    readonly ROOM_IMAGE: Locator;
    readonly FACILITIES: Locator;
    readonly ROOM_TITLE: Locator;
    readonly ROOM_CAPACITY: Locator;
    readonly BOOKING_PANEL: Locator;
    constructor(page: Page){
        super(page);
        this.START_DATE_SELECTOR = page.getByText('Nhận phòng', { exact: true }).locator('..');
        this.END_DATE_SELECTOR = page.getByText('Trả phòng', { exact: true }).locator('..');
        this.ROOM_IMAGE = page.locator('.ant-image-img');
        this.FACILITIES = page.getByRole('heading', { name: 'Các tiện ích đi kèm' }).locator('..');
        this.ROOM_TITLE = page.locator('h2');
        this.ROOM_CAPACITY = page.locator('p').filter({ hasText: /^\d+\s*Khách\s*•/ });
        this.BOOKING_PANEL = page.getByRole('button', { name: 'Đặt phòng' }).locator('..');
    }

    open = async(): Promise<void>  => {
        await this.page.goto("http://demo5.cybersoft.edu.vn/");
    }
}