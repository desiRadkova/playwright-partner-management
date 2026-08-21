import { test, expect } from '@playwright/test';
import { environment } from '../../config/environments';
let BASE_URL = environment.baseUrl

/**
 * Login Test Cases
 *
 * POSITIVE TEST CASES
 * -------------------
 * PMLOG001 - Login with valid email and valid password.
 *
 * NEGATIVE TEST CASES
 * -------------------
 *
 * 1. Empty fields
 * PMLOG002 - Login with empty email and empty password.
 *
 * 2. Missing email
 * PMLOG003 - Login with empty email and valid password.
 *
 * 3. Missing password
 * PMLOG004 - Login with valid email and empty password.
 *
 * 4. Invalid credentials
 * PMLOG005 - Login with valid email format and invalid password.
 *
 * 5. Invalid email format
 * PMLOG006 - Login with invalid email format.
 */
test.describe('Positive - Valid credentials', () => {
test('PMLOG001 - Positive - User can login successfully', async ({ page }) => {
    await page.goto(BASE_URL);
    console.log("Successfully opened: " + BASE_URL);
    await page
        .locator('input[autocomplete="email"]')
        .fill(environment.username);
    await expect(
        page.locator('input[autocomplete="email"]')
    ).toHaveValue(environment.username);
    await page
        .locator('input[autocomplete="current-password"]')
        .fill(environment.password);
    await expect(
        page.locator('input[autocomplete="current-password"]')
    ).toHaveValue(environment.password);
    console.log("The input fields has been filled.");
    await page.getByRole('button', { name: 'Логин' }).click();
    await expect(page).toHaveURL(/requests/);
    console.log("Login has been successfull and the current url is: ", page.url());
});
});
//Negative Tests
test.describe('Negative - Invalid credentials', () => {
test('PMLOG002 - Negative - Longin with no data on email and password fields.', async ({ page }) => {
    await page.goto(BASE_URL);
    console.log("Successfully opened: " + BASE_URL);
    await page
        .locator('input[autocomplete="email"]')
        .fill("");
    await expect(
        page.locator('input[autocomplete="email"]')
    ).toHaveValue("");
    await page
        .locator('input[autocomplete="current-password"]')
        .fill("");
    await expect(
        page.locator('input[autocomplete="current-password"]')
    ).toHaveValue("");
    console.log("The input fields has been filled.");
    await page.getByRole('button', { name: 'Логин' }).click();
    await expect(page).toHaveURL(BASE_URL+"/login");
    console.log("Login was not successfull and the current url is: ", page.url());
});
test('PMLOG003 - Negative - Longin with no data on email and with data on password fields.', async ({ page }) => {
    await page.goto(BASE_URL);
    console.log("Successfully opened: " + BASE_URL);
    await page
        .locator('input[autocomplete="email"]')
        .fill("");
    await expect(
        page.locator('input[autocomplete="email"]')
    ).toHaveValue("");
    await page
        .locator('input[autocomplete="current-password"]')
        .fill(environment.password);
    await expect(
        page.locator('input[autocomplete="current-password"]')
    ).toHaveValue(environment.password);
    console.log("The input fields has been filled.");
    await page.getByRole('button', { name: 'Логин' }).click();
    await expect(page).toHaveURL(BASE_URL+"/login");
    console.log("Login was not successfull and the current url is: ", page.url());
});
test('PMLOG004 - Negative - Longin with data on email and with no data on password fields.', async ({ page }) => {
    await page.goto(BASE_URL);
    console.log("Successfully opened: " + BASE_URL);
    await page
        .locator('input[autocomplete="email"]')
        .fill(environment.username);
    await expect(
        page.locator('input[autocomplete="email"]')
    ).toHaveValue(environment.username);
    await page
        .locator('input[autocomplete="current-password"]')
        .fill("");
    await expect(
        page.locator('input[autocomplete="current-password"]')
    ).toHaveValue("");
    console.log("The input fields has been filled.");
    await page.getByRole('button', { name: 'Логин' }).click();
    await expect(page).toHaveURL(BASE_URL+"/login");
    console.log("Login was not successfull and the current url is: ", page.url());
});
test('PMLOG005 - Negative - Login with valid email format and invalid password.', async ({ page }) => {
    await page.goto(BASE_URL);
    console.log("Successfully opened: " + BASE_URL);
    await page
        .locator('input[autocomplete="email"]')
        .fill("invalid.user@example.com");
    await expect(
        page.locator('input[autocomplete="email"]')
    ).toHaveValue("invalid.user@example.com");
    await page
        .locator('input[autocomplete="current-password"]')
        .fill("test");
    await expect(
        page.locator('input[autocomplete="current-password"]')
    ).toHaveValue("test");
    console.log("The input fields has been filled.");
    await page.getByRole('button', { name: 'Логин' }).click();
    await expect(page).toHaveURL(BASE_URL+"/login");
    console.log("Login was not successfull and the current url is: ", page.url());
});
test('PMLOG006 - Negative - Login with invalid email format.', async ({ page }) => {
    await page.goto(BASE_URL);
    console.log("Successfully opened: " + BASE_URL);
    await page
        .locator('input[autocomplete="email"]')
        .fill("test@");
    await expect(
        page.locator('input[autocomplete="email"]')
    ).toHaveValue("test@");
    await page
        .locator('input[autocomplete="current-password"]')
        .fill("test");
    await expect(
        page.locator('input[autocomplete="current-password"]')
    ).toHaveValue("test");
    console.log("The input fields has been filled.");
    await page.getByRole('button', { name: 'Логин' }).click();
    await expect(page).toHaveURL(BASE_URL+"/login");
    console.log("Login was not successfull and the current url is: ", page.url());
});
});