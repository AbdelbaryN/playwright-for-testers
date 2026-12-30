import {test, expect} from '@playwright/test'

//first test case
test('login page has the correct title', async ({page}) =>{
    await page.goto('/');
    await expect(page).toHaveTitle('Swag Labs');
});

test('standard_user can login', async ({page}) => {
    await page.goto('/');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    const loginbutton = page.getByRole('button', {name: 'Login'});
    await loginbutton.click();
    await expect(page).toHaveURL(/inventory/);
});