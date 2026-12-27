import { Locator, Page } from "@playwright/test";
import { BasePage } from "./base/BasePage";
import {expect} from "../fixtures/fixtures";

export class RegisterPage extends BasePage {
    readonly PROFILE_ICON: Locator;
    readonly REGISTER_OPT: Locator;
    
    readonly REGISTER_DIALOG: Locator;
    readonly USERNAME_FIELD: Locator;
    readonly EMAIL_FIELD: Locator;
    readonly PASSWORD_FIELD: Locator;
    readonly PHONE_NR_FIELD: Locator;
    readonly BIRTHDAY: Locator;
    readonly GENDER: Locator;
    readonly REGISTER_BTN: Locator;

    constructor(page: Page){
        super(page);
        this.PROFILE_ICON = page.locator('nav button:has(img)')
        this.REGISTER_OPT = page.getByRole('button', { name: 'Đăng ký' })

        this.REGISTER_DIALOG = page.getByRole('dialog');
        this.USERNAME_FIELD = this.REGISTER_DIALOG.getByRole('textbox', { name: 'Name' });
        this.EMAIL_FIELD = this.REGISTER_DIALOG.getByRole('textbox', { name: 'Điền tên vào đây...' });
        this.PASSWORD_FIELD = this.REGISTER_DIALOG.getByRole('textbox', { name: 'Điền mật khẩu....' });
        this.PHONE_NR_FIELD = this.REGISTER_DIALOG.getByRole('textbox', { name: 'Phone number' });
        this.BIRTHDAY = this.REGISTER_DIALOG.getByRole('textbox', { name: 'Birthday' });
        this.GENDER = this.REGISTER_DIALOG.getByRole('combobox', { name: 'Gender' });

        this.REGISTER_BTN = page.getByRole('button', { name: 'Đăng ký' });
    }

    open = async (): Promise<void> => {
        await this.page.goto("http://demo5.cybersoft.edu.vn/");
    }

    openRegisterForm = async (): Promise<void> => {
        await this.click(this.PROFILE_ICON);
        await this.click(this.REGISTER_OPT);
    }

    registerAccount = async(
                            birthday: string
    ): Promise<void> => {
        await this.enterText(this.BIRTHDAY, birthday);
    }
}