import { expect, test, Page } from '@playwright/test';
import { User } from '../Utils/FakerUtils';

const RahulPracticeSite = "https://rahulshettyacademy.com/AutomationPractice/";


async function createUser(page: Page, user: User) {
  const { firstName, lastName, email, password } = user;
  await page.locator("#gender-male").click();
  await page.locator("#FirstName").fill(firstName);
  await page.locator("#LastName").fill(lastName);
  await page.locator("#Email").fill(email);
  await page.locator("#Password").fill(password);
  await page.locator("#ConfirmPassword").fill(password);
  await page.locator('#register-button').click();
}

test('Radio Button click', async ({page})=>{
  await page.goto(RahulPracticeSite);
  await page.locator("[value='radio2']").click();
})

test('Fill Country and select dynamic dropdown', async ({page}) => {
  await page.goto(RahulPracticeSite);
  await page.locator('.ui-autocomplete-input').fill("can");
  await page.getByText('Canada').click();
})

test('Select static dropdown', async ({page}) => {
 await page.goto(RahulPracticeSite);
 await page.locator("#dropdown-class-example").selectOption("Option2");
})

test('Checkbox click', async ({page})=>{
  await page.goto(RahulPracticeSite);
  await page.locator("#checkBoxOption2").click();
  await page.waitForTimeout(2000);
})

test('Another tab', async ({browser})=>{
  let context = browser.newContext();
  let page = (await context).newPage();
  (await page).goto(RahulPracticeSite);
  (await page).locator("#openwindow").click();

  const newPage = (await context).waitForEvent('page');
  (await newPage).close();

})