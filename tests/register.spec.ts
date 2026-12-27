import {test, expect} from "../fixtures/fixtures";
import { RegisterPage } from "../pages/RegisterPage";

test.describe("Register page", () => {
    test.beforeEach(async ({registerPage}) => {
        await test.step("Mở trang home", async() => {
            await registerPage.open();
        })
    })

    test("Mở form đăng ký tài khoản", async ({registerPage}) => {
        await test.step("Mở hộp thoại đăng ký", async() => {
            await registerPage.openRegisterForm();
        })
        await test.step("Điền thông tin đăng nhập", async () => {
            await registerPage.registerAccount("14/12/2003");
        });
    })
})