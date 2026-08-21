import { Page, expect } from '@playwright/test';
import { environment } from '../config/environments';

export async function login(page: Page) {
    await page.goto(environment.baseUrl);

    console.log('Successfully opened:', environment.baseUrl);

    const emailField = page.locator(
        'input[autocomplete="email"]'
    );

    const passwordField = page.locator(
        'input[autocomplete="current-password"]'
    );

    await emailField.fill(environment.username);
    await expect(emailField).toHaveValue(environment.username);

    await passwordField.fill(environment.password);
    await expect(passwordField).toHaveValue(environment.password);

    await page.getByRole('button', { name: 'Логин' }).click();

    await expect(page).toHaveURL(/requests/);

    console.log(
        'Login successful. Current URL:',
        page.url()
    );
}
