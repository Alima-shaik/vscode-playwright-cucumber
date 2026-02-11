const { Given, When, Then, setDefaultTimeout } = require('@cucumber/cucumber');
//const { chromium } = require('playwright');
const{chromium,expect} = require("playwright/test");
//const {page} = require('playwright')

setDefaultTimeout(60 * 1000); // increase timeout

let browser;
let page;

Given('chrome browser is open', async function () {
  browser = await chromium.launch({ headless: false }); // set headless: true if you don’t want UI
  page = await browser.newPage();
});

Given('user is on login Page', async function () {
  await page.goto('https://www.saucedemo.com/'); // replace with your login page URL
});

When('user enters standard_user and secret_sauce', async function (){
  await page.getByPlaceholder('Username').fill('standard_user'); // adjust selector if different
  await page.getByPlaceholder('Password').fill('secret_sauce');
});

When('user clicks on login', async function () {
  await page.getByRole('button',{name:'Login'}).click();
  
});

Then('user is navigated to home page', async function () {
   // waits for element on home page
  await browser.close();
});
