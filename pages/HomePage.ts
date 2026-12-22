import { Locator, Page } from "@playwright/test";
import { BasePage } from "./base/BasePage";

export class HomePage extends BasePage {
    // homepage locators
    readonly SEARCH_BTN: Locator
    readonly SIGNIN_BTN: Locator
    readonly REGISTER_BTN: Locator
    readonly USERPROFILE_BTN: Locator

    constructor(page: Page){
        super(page);
        this.SEARCH_BTN = page.getByRole('img', { name: 'search' }).locator('svg')
        this.SIGNIN_BTN = page.getByRole('button', { name: 'Đăng nhập' })
        this.REGISTER_BTN = page.getByRole('button', { name: 'Đăng ký' })
        this.USERPROFILE_BTN = page.locator('nav button:has(img)')
    }

    open = async(): Promise<void> => {
        await this.page.goto('https://demo5.cybersoft.edu.vn')
    }

    checkSigninBtn = async(): Promise<boolean> => {
        let isSigninBtnVisible = false;
        await this.USERPROFILE_BTN.click();
        if (await this.SIGNIN_BTN.isVisible()){
            isSigninBtnVisible = true;
        }
        return isSigninBtnVisible;
    }
}