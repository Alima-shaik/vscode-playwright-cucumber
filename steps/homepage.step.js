const { Given, When, Then } = require('@cucumber/cucumber');
const { chromium } = require('playwright');

let browser;
let page;

Given('browser is open', async function () {
  browser = await chromium.launch({ headless: false }); // set headless:true if you don’t want a visible browser
  page = await browser.newPage();
});

Given('user is on google search page', async function () {
  await page.goto('https://www.google.com');
});

When('user enters a text in search box', async function () {
  await page.fill('input[name="q"]', 'Cucumber BDD');
  await page.keyboard.press('Enter');
});

Then('user is navigated to search result', async function () {
  await page.waitForSelector('#search'); // wait until results are visible
  const title = await page.title();
  if (!title.toLowerCase().includes('cucumber bdd')) {
    throw new Error('Search results page not displayed correctly');
  }
  await browser.close();
});
