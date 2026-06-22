
import {test, expect} from "@playwright/test";
import { Loginpage } from "../Pages/Loginpage";
import { Homepage} from "../Pages/Homepage";

test("loginthapplication",async({page})=>{

  const loginpage=new Loginpage(page);
  await loginpage.goto(); 

  await loginpage.doLogin("dinkrishnamoorthy@gmail.com","Dinesh@02");
  await expect(page).toHaveURL('https://demowebshop.tricentis.com/');


   const homepage=new Homepage(page);
    await homepage.VerifyHomepage();
    await page.waitForTimeout(3000)


});