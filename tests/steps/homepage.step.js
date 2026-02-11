const { Given, When, Then, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium } = require('playwright');

setDefaultTimeout(60 * 1000); // increase timeout

let browser;
let page;

Given('browser is open', async function () {
  browser = await chromium.launch({ headless: false });
  page = await browser.newPage();
});

Given('user is on google search page', async function () {
  await page.goto('https://duckduckgo.com/');
});

When('user enters a text in search box', async function () {
  await page.getByRole('combobox', { name: 'Search' }).click();
  await page.getByRole('combobox', { name: 'Search' }).fill('cucumber bdd');
 
  await page.keyboard.press('Enter');
  await page.close();
  await browser.close();
});

/*Then('user is navigated to search result', async function () {
  
  const title = await page.title();
  if (!title.toLowerCase().includes('cucumber bdd')) {
    throw new Error('Search results page not displayed correctly');
  }
  await browser.close();
});*/
