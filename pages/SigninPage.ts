import { Locator, Page } from "@playwright/test";
import {expect} from "../fixtures/fixtures";
import { BasePage } from "./base/BasePage";

export class SigninPage extends BasePage {
    
    readonly EMAIL_FIELD: Locator;
    readonly PASSWORD_FIELD: Locator;
    readonly CLOSE_BTN: Locator;
    readonly SIGNIN_BTN: Locator; // button in the login dialog
    readonly SIGNIN_OPTION: Locator; // menu option when clicking on the user profile icon
    readonly SIGNIN_DIALOG: Locator;
    readonly USERPROFILE_BTN: Locator;
    readonly LOGIN_TOAST_NOTIFICATION: Locator;


    constructor(page: Page){
        super(page);
        this.USERPROFILE_BTN = page.locator('nav button:has(img)')
        this.SIGNIN_OPTION = page.getByRole('button', { name: 'Đăng nhập' })
        
        this.SIGNIN_DIALOG = page.getByRole('dialog');
        this.EMAIL_FIELD = this.SIGNIN_DIALOG.getByRole('textbox', { name: 'Email' })
        this.PASSWORD_FIELD = page.getByRole('textbox', { name: 'Mật khẩu' })
        this.CLOSE_BTN = page.getByRole('button', { name: 'Close' })
        this.SIGNIN_BTN = this.SIGNIN_DIALOG.getByRole('button', { name: 'Đăng nhập' })
        this.LOGIN_TOAST_NOTIFICATION = page.locator('div.ant-message-notice')

    }

    open = async (): Promise<void> => {
        await this.page.goto('https://demo5.cybersoft.edu.vn')
    }

    openLoginPrompt = async(): Promise<void> => {
        await this.USERPROFILE_BTN.click();
        await this.SIGNIN_OPTION.click();
    }

    login = async(email: string, password: string): Promise<void> => {
        await this.enterText(this.EMAIL_FIELD, email);
        await this.enterText(this.PASSWORD_FIELD, password)
        await this.click(this.SIGNIN_BTN);
    }

}