import {chromium} from '@playwright/test'

async function main() {
    const browser = await chromium.launch({headless: false});
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://www.saucedemo.com/')
    console.log(await page.title());

    await browser.close();
}
main();