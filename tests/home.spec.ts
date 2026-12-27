import { expect, test } from "../fixtures/fixtures";
import { HomePage } from "../pages/HomePage";

test.describe("Home page", () => {
    test.beforeEach(async ({homePage}) => {

        await test.step("Mở trang home", async () => {
            await homePage.open();
        })
    });

    test("Kiểm tra xuất hiện nút đăng nhập", async ({ homePage }) => {
        // await allure.story("HomePage UI");
        // await allure.severity("critical");

        // const homePage = new HomePage(page)
        await test.step("Kiểm tra xuất hiện logo, icon, các thành phố", async () => {
        await homePage.checkSigninBtn();
        });
    });
});
