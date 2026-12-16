import { Locator, Page }from '@playwright/test'
import { TimeOutConstant } from '../../constants/TimeoutConstants.ts';

export class BasePage {
    protected page: Page;

    constructor(page: Page){
        this.page = page;
    }

    // common page interaction methods

    async enterText(locator: Locator,
                    text: string,
                    timeOut: number = TimeOutConstant.TIME_OUT_DEFAULT
    ){
        await locator.fill(text, {timeout: timeOut});
    }

    async click(locator: Locator,
                timeOut: number = TimeOutConstant.TIME_OUT_DEFAULT,
    ){
        await locator.click({
            timeout: timeOut
        });
    }
}

