import { Page } from "@playwright/test";
import { BasePage } from "./base/BasePage";

export class HomePage extends BasePage {
    // homepage locators

    constructor(page: Page){
        super(page);
    }
}