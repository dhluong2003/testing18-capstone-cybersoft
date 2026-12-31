import { signinData } from "../data_generator/signinData";
import { expect, test } from "../fixtures/fixtures";
import { SigninPage } from "../pages/SigninPage";

test.describe("Signin page", () => {
    test.beforeEach(async ({signinPage}) => {
        await test.step("Mở trang chủ cyberbnb", async () => {
            await signinPage.open();
        })
        await test.step("Mở hộp thoại đăng nhập", async () => {
            await signinPage.openLoginPrompt();
        })
    });

    // TC_00 User signin
    test("Kiểm tra đăng nhập dùng tài khoản hợp lệ", async ({signinPage}) =>{
        await test.step("Đăng nhập bằng 1 người dùng đã tạo", async() => {
            const email = process.env.USER_NAME;
            const password = process.env.PASSWORD;
            if (!email || !password) {
                throw new Error("Please set your own username and password before continuing")
            }
            await signinPage.login(email, password);
        });
    });

    // TC_01 Nonexistent email
    test("Kiểm tra đăng nhập dùng email không tồn tại", async ({signinPage}) => {
        await test.step("Tạo 1 email giả sau đó đăng nhập", async () => {
            const {email, password} = signinData.unknownAccount();
            await signinPage.login(email, password);
        })
        
    })

    // TC_02
    test("Đăng nhập với email chưa từng dùng để đăng ký", async ({signinPage}) => {
        await test.step("Đăng nhập bằng username + password ngẫu nhiên", async () => {
            const testEmail = process.env.USER_NAME;
            if (!testEmail) {
                throw new Error("Please set an email before continuing");
            }
            const {email, password} = signinData.wrongPassword(testEmail);
            await signinPage.login(email, password);
        })
    })
    // TC_03
    test("Đăng nhập nhưng bỏ trống trường email", async ({signinPage}) => {
        await test.step("", async () => {
            
        })
    })
    // TC_04
    test("Đăng nhập nhưng bỏ trống password", async ({signinPage}) => {
        await test.step("", async () => {

        })
    })
});