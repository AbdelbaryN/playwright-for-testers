import { test, expect } from '@playwright/test'



// getByTestId
test('login with getByTestId', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('username').fill('standard_user');
    await page.getByTestId('password').fill('secret_sauce');
    await page.getByTestId('login-button').click();
    await expect(page.getByTestId('title')).toHaveText('Products');
});

// getByRole

test('login with getByRole', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
    await page.getByRole('textbox', {name: 'Password'}).fill('secret_sauce');
    await page.getByRole('button', {name: 'Login'}).click();
    expect(page.getByText('Products', {exact: true})).toBeVisible();
});

//getByPlaceholder
test('login with getByPlaceholder', async ({ page }) => {
    await page.goto('/');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', {name: 'Login'}).click();
    expect(page.getByText('Products', {exact: true})).toBeVisible();
});


//getByText

test('login with getByText', async ({ page }) => {
    await page.goto('/');
    await page.getByPlaceholder('Username').fill('locked_out_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', {name: 'Login'}).click();
    expect(page.getByText('Sorry, this user has been locked out.')).toBeVisible();
});

// CSS & XPath -> locator

test('login with CSS', async ({page})=>{
    await page.goto('/');
    await page.locator('#user-name').fill('standard_user');
    // await page.locator('[data-test= "username"]').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();
    await expect(page.locator('.title')).toHaveText('Products');
})

test('login with XPath', async ({page})=>{
    await page.goto('/');
    await page.locator('//input[@id="user-name"]').fill('standard_user');
    await page.locator('//input[@id="password"]').fill('secret_sauce');
    await page.locator('//input[@id="login-button"]').click();
    await expect(page.locator('//span[@class="title"]')).toHaveText('Products');

    /**
     * /html/body/div[1]/div/div/header/div[2]/span
     * 
    */
})