import { expect, test } from "../fixtures/fixtures";
import { SigninPage } from "../pages/SigninPage";

test.describe("Signin page", () => {
    test.beforeEach(async ({signinPage}) => {
        await test.step("Mở trang chủ cyberbnb", async () => {
            signinPage.open();
        })
    });

    // TC_00 User signin
    test("Kiểm tra đăng nhập dùng tài khoản admin", async ({signinPage}) =>{
        await test.step("Mở hộp thoại đăng nhập", async () => {
            await signinPage.openLoginPrompt();
        })
        await test.step("Đăng nhập bằng người dùng admin", async() => {
            await signinPage.login("admin@gmail.com", "123456");
        });
    });

    test("Đăng nhập với email chưa từng dùng để đăng ký", async ({signinPage}) => {
        await test.step("Mở hộp thoại đăng nhập", async () => {
            await signinPage.openLoginPrompt();
        })
        await test.step("")
    })
});