import {test} from '@playwright/test'

test('open SauceDemo', async({page})=> {
    await page.goto('https://www.saucedemo.com/');
    console.log(await page.title());
    console.log(await page.url());
})