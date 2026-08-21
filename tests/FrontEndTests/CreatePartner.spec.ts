import { test, expect } from '@playwright/test';
import { environment } from '../../config/environments';
import { login } from '../../helpers/login-helper';
import { navigateToCreatePartner } from '../../helpers/navigate-to-partners';

let BASE_URL = environment.baseUrl;
/**
 * Create Partner Test Cases
 *
 * POSITIVE TEST CASES
 * -------------------
 * PMPART001 - User can create a new partner with a valid PNG image.
 *
 * NEGATIVE TEST CASES
 * -------------------
 *
 * 1. Unsupported image format - GIF
 * PMPART002 - Verify that partner creation is prevented when a GIF image is uploaded.
 *
 * 2. Unsupported image format - SVG
 * PMPART003 - Verify that partner creation is prevented when an SVG image is uploaded.
 *
 * NOTE:
 * GIF and SVG are currently treated as unsupported formats based on the
 * negative test scenario. Expected behavior should be confirmed with the
 * product/business requirements.
 */
test.describe('Partner Management', () => {
    //Positive
    test('PMPART001 - Positive - User can open Create Partner form', async ({ page }) => {

        // Login
        await login(page);

        // Navigate to Partners
        await navigateToCreatePartner(page);

        // --------------------------------------------------
        // Open Create Partner form
        // --------------------------------------------------
        let bulgarianNewPartner = page.getByText('Нов партньор', {
            exact: true
        });
        await bulgarianNewPartner.click();

        console.log('Create Partner button clicked.');

        let createPartnerDialog = page.getByRole('dialog');

        await expect(
            createPartnerDialog.getByText('Нов партньор', {
                exact: true
            })
        ).toBeVisible();

        console.log(
            'The dialog with the form for New Partner creation is open.'
        );
        //Name 
        let partnerNameString = `Test Partner ${Date.now()}`;

        let partnerNameInput = page.locator('#name-field');
        await expect(partnerNameInput).toBeVisible();
        await partnerNameInput.fill(partnerNameString);
        await expect(partnerNameInput).toHaveValue(partnerNameString);
        console.log("The input for Name has been filled");
        //Type
        let partnerType = page.locator('#partner-type-field');
        let partnerTypeSelect = partnerType.locator('xpath=../..');

        await expect(partnerType).toBeVisible();

        await partnerType.click();

        await page.getByText('Сервиз', { exact: true }).click();

        await expect(
            partnerTypeSelect.locator('.ant-select-selection-item')
        ).toHaveText('Сервиз');
        console.log("The drop down for Type has been filled");
        //Services

        let serviceDropdown = page.locator('#service-types-field');

        await serviceDropdown.click();

        let grindingOption = page
            .locator('.ant-select-item-option')
            .filter({ hasText: 'Шлайфане на глава' });

        await expect(grindingOption).toBeVisible();
        await grindingOption.click();

        await serviceDropdown.click();

        let oilChangeOption = page
            .locator('.ant-select-item-option')
            .filter({ hasText: 'Смяна на масло' });

        await expect(oilChangeOption).toBeVisible();
        await oilChangeOption.click();

        // Assertions
        let serviceSelect = page
            .locator('.ant-select')
            .filter({ has: page.locator('#service-types-field') });

        let selectedServices = serviceSelect.locator(
            '.ant-select-selection-overflow-item'
        ).filter({
            hasNot: page.locator('.ant-select-selection-search')
        });

        await expect(selectedServices).toHaveCount(2);

        await expect(selectedServices).toContainText([
            'Шлайфане на глава',
            'Смяна на масло'
        ]);
        console.log("The drop down for Services has been filled with exact 2 elements");
        await page.keyboard.press('Escape');
        //await expect(page.locator('#service-types-field')).toBeHidden();

        //Subscription Plan
        let subscriptionDropdown = page.locator('#subscription-tier-field');

        await subscriptionDropdown.click();

        await subscriptionDropdown.fill('Premium Ultra MAX');

        let premiumOption = page.getByText('Premium Ultra MAX', {
            exact: true
        });

        await expect(premiumOption).toBeVisible();
        await premiumOption.click();

        let subscriptionSelect = page
            .locator('.ant-select')
            .filter({ has: page.locator('#subscription-tier-field') });

        await expect(
            subscriptionSelect.locator('.ant-select-selection-item')
        ).toHaveText('Premium Ultra MAX');

        console.log('Subscription plan "Premium Ultra MAX" has been selected.');

        //Address
        // Address
        let addressField = page.locator('#address-field');

        await addressField.fill('Sofia, Bulgaria');

        await expect(addressField).toHaveValue('Sofia, Bulgaria');

        console.log('Address text has been entered.');

        // Wait for Google autocomplete suggestions
        let addressSuggestion = page.locator('.pac-item').first();

        await expect(addressSuggestion).toBeVisible({
            timeout: 10000
        });

        console.log('Address suggestion is visible.');

        await addressSuggestion.click();

        console.log('Address suggestion has been selected.');

        // Verify that the application no longer shows the address validation error
        let addressError = page.getByText('Моля, изберете адрес!', {
            exact: true
        });

        await expect(addressError).toBeHidden({
            timeout: 5000
        });

        console.log('Address has been successfully selected.');

        //Telephone
        let phoneField = page.locator('#phone-field');

        await phoneField.fill('+359888123456');

        console.log(
            'Phone field value:',
            await phoneField.inputValue()
        );

        console.log('The Telephone has been filled.');

        //Contact Person
        let contactPersonField = page.locator('#contact-person-field');

        await contactPersonField.fill('Petar Petrov');

        console.log(
            'Contact Person field value:',
            await contactPersonField.inputValue()
        );

        console.log('The Contact Person has been filled.');
        //Description
        let descriptionField = page.locator('#description-field');

        await descriptionField.fill('This is a test Create Partner');

        console.log(
            'Description field value:',
            await descriptionField.inputValue()
        );

        console.log('The Description has been filled.');

        //Logo - what should be the accseptable format?
        // --------------------------------------------------
        // Logo
        // --------------------------------------------------

        let logoInput = page.locator(
            'input[type="file"][name="file-upload"]'
        );

        await logoInput.setInputFiles(
            'test-data/images/test-partner-logo.png'
        );

        console.log('Partner logo has been uploaded.');

        // --------------------------------------------------
        // Photo modal
        // --------------------------------------------------

        let visibleModals = page.locator('.ant-modal-wrap:visible');

        await expect(visibleModals).toHaveCount(2, {
            timeout: 15000
        });

        console.log('Photo modal is open.');

        let photoModal = page.locator('.ant-modal-wrap:visible').last();

        let photoSaveButton = photoModal.getByRole('button', {
            name: 'Запази'
        });

        await expect(photoSaveButton).toBeVisible();
        await expect(photoSaveButton).toBeEnabled();

        console.log('Photo Save button is visible and enabled.');

        await photoSaveButton.click();

        console.log('Photo Save button clicked.');

        // IMPORTANT:
        // Do NOT use editPhotoModal.toBeHidden()
        // because the locator may resolve to the remaining main modal.

        // Wait until only the Partner modal remains
        await expect(
            page.locator('.ant-modal-wrap:visible')
        ).toHaveCount(1, {
            timeout: 10000
        });

        console.log('Photo modal has been closed.');

        // --------------------------------------------------
        // Save Partner
        // --------------------------------------------------

        let savePartnerButton = page.locator('#save-button');

        await expect(savePartnerButton).toBeVisible({
            timeout: 15000
        });

        await expect(savePartnerButton).toBeEnabled();

        console.log('Main Partner Save button is visible and enabled.');

        await savePartnerButton.click();

        console.log('Partner form has been saved.');

        // --------------------------------------------------
        // Verify
        // --------------------------------------------------

        let createdPartner = page
            .locator('tr')
            .filter({ hasText: partnerNameString });

        await expect(createdPartner).toHaveCount(1);
        console.log('Test Partner was successfully created.');

    });
    //Negative
    test('PMPART002 - Negative - User upload not valid image format gif', async ({ page }) => {

        // Login
        await login(page);

        // Navigate to Partners
        await navigateToCreatePartner(page);
        // --------------------------------------------------
        // Open Create Partner form
        // --------------------------------------------------
        let bulgarianNewPartner = page.getByText('Нов партньор', {
            exact: true
        });
        await bulgarianNewPartner.click();

        console.log('Create Partner button clicked.');

        let createPartnerDialog = page.getByRole('dialog');

        await expect(
            createPartnerDialog.getByText('Нов партньор', {
                exact: true
            })
        ).toBeVisible();

        console.log(
            'The dialog with the form for New Partner creation is open.'
        );
        //Name 
        let partnerNameString = `Test Partner ${Date.now()}`;

        let partnerNameInput = page.locator('#name-field');
        await expect(partnerNameInput).toBeVisible();
        await partnerNameInput.fill(partnerNameString);
        await expect(partnerNameInput).toHaveValue(partnerNameString);
        console.log("The input for Name has been filled");
        //Type
        let partnerType = page.locator('#partner-type-field');
        let partnerTypeSelect = partnerType.locator('xpath=../..');

        await expect(partnerType).toBeVisible();

        await partnerType.click();

        await page.getByText('Сервиз', { exact: true }).click();

        await expect(
            partnerTypeSelect.locator('.ant-select-selection-item')
        ).toHaveText('Сервиз');
        console.log("The drop down for Type has been filled");
        //Services

        let serviceDropdown = page.locator('#service-types-field');

        await serviceDropdown.click();

        let grindingOption = page
            .locator('.ant-select-item-option')
            .filter({ hasText: 'Шлайфане на глава' });

        await expect(grindingOption).toBeVisible();
        await grindingOption.click();

        await serviceDropdown.click();

        let oilChangeOption = page
            .locator('.ant-select-item-option')
            .filter({ hasText: 'Смяна на масло' });

        await expect(oilChangeOption).toBeVisible();
        await oilChangeOption.click();

        // Assertions
        let serviceSelect = page
            .locator('.ant-select')
            .filter({ has: page.locator('#service-types-field') });

        let selectedServices = serviceSelect.locator(
            '.ant-select-selection-overflow-item'
        ).filter({
            hasNot: page.locator('.ant-select-selection-search')
        });

        await expect(selectedServices).toHaveCount(2);

        await expect(selectedServices).toContainText([
            'Шлайфане на глава',
            'Смяна на масло'
        ]);
        console.log("The drop down for Services has been filled with exact 2 elements");
        await page.keyboard.press('Escape');
        //await expect(page.locator('#service-types-field')).toBeHidden();

        //Subscription Plan
        let subscriptionDropdown = page.locator('#subscription-tier-field');

        await subscriptionDropdown.click();

        await subscriptionDropdown.fill('Premium Ultra MAX');

        let premiumOption = page.getByText('Premium Ultra MAX', {
            exact: true
        });

        await expect(premiumOption).toBeVisible();
        await premiumOption.click();

        let subscriptionSelect = page
            .locator('.ant-select')
            .filter({ has: page.locator('#subscription-tier-field') });

        await expect(
            subscriptionSelect.locator('.ant-select-selection-item')
        ).toHaveText('Premium Ultra MAX');

        console.log('Subscription plan "Premium Ultra MAX" has been selected.');

        //Address
        // Address
        let addressField = page.locator('#address-field');

        await addressField.fill('Sofia, Bulgaria');

        await expect(addressField).toHaveValue('Sofia, Bulgaria');

        console.log('Address text has been entered.');

        // Wait for Google autocomplete suggestions
        let addressSuggestion = page.locator('.pac-item').first();

        await expect(addressSuggestion).toBeVisible({
            timeout: 10000
        });

        console.log('Address suggestion is visible.');

        await addressSuggestion.click();

        console.log('Address suggestion has been selected.');

        // Verify that the application no longer shows the address validation error
        let addressError = page.getByText('Моля, изберете адрес!', {
            exact: true
        });

        await expect(addressError).toBeHidden({
            timeout: 5000
        });

        console.log('Address has been successfully selected.');

        //Telephone
        let phoneField = page.locator('#phone-field');

        await phoneField.fill('+359888123456');

        console.log(
            'Phone field value:',
            await phoneField.inputValue()
        );

        console.log('The Telephone has been filled.');

        //Contact Person
        let contactPersonField = page.locator('#contact-person-field');

        await contactPersonField.fill('Petar Petrov');

        console.log(
            'Contact Person field value:',
            await contactPersonField.inputValue()
        );

        console.log('The Contact Person has been filled.');
        //Description
        let descriptionField = page.locator('#description-field');

        await descriptionField.fill('This is a test Create Partner');

        console.log(
            'Description field value:',
            await descriptionField.inputValue()
        );

        console.log('The Description has been filled.');

        //Logo - what should be the accseptable format?
        // --------------------------------------------------
        // Logo
        // --------------------------------------------------

        let logoInput = page.locator(
            'input[type="file"][name="file-upload"]'
        );

        await logoInput.setInputFiles(
            'test-data/images/test-partner-logo.gif'
        );

        console.log('Partner logo has been uploaded.');

        // --------------------------------------------------
        // Photo modal
        // --------------------------------------------------

        let visibleModals = page.locator('.ant-modal-wrap:visible');

        await expect(visibleModals).toHaveCount(2, {
            timeout: 15000
        });

        console.log('Photo modal is open.');

        let photoModal = page.locator('.ant-modal-wrap:visible').last();

        let photoSaveButton = photoModal.getByRole('button', {
            name: 'Запази'
        });

        await expect(photoSaveButton).toBeVisible();
        await expect(photoSaveButton).toBeEnabled();

        console.log('Photo Save button is visible and enabled.');

        await photoSaveButton.click();

        console.log('Photo Save button clicked.');

        // IMPORTANT:
        // Do NOT use editPhotoModal.toBeHidden()
        // because the locator may resolve to the remaining main modal.

        // Wait until only the Partner modal remains
        await expect(
            page.locator('.ant-modal-wrap:visible')
        ).toHaveCount(1, {
            timeout: 10000
        });

        console.log('Photo modal has been closed.');

        // --------------------------------------------------
        // Save Partner
        // --------------------------------------------------

        let savePartnerButton = page.locator('#save-button');

        await expect(savePartnerButton).toBeVisible({
            timeout: 15000
        });

        await expect(savePartnerButton).toBeEnabled();

        console.log('Main Partner Save button is visible and enabled.');

        await savePartnerButton.click();

        console.log('Partner form has been saved.');

        // --------------------------------------------------
        // Verify
        // --------------------------------------------------

        let createdPartner = page
            .locator('tr')
            .filter({ hasText: partnerNameString });

        await expect(createdPartner).toHaveCount(0);
        console.log('Test Partner was not successfully created.');

    });

    test('PMPART003 - Negative - User upload not valid image format svg', async ({ page }) => {

        // Login
        await login(page);

        // Navigate to Partners
        await navigateToCreatePartner(page);
        // --------------------------------------------------
        // Open Create Partner form
        // --------------------------------------------------
        let bulgarianNewPartner = page.getByText('Нов партньор', {
            exact: true
        });
        await bulgarianNewPartner.click();

        console.log('Create Partner button clicked.');

        let createPartnerDialog = page.getByRole('dialog');

        await expect(
            createPartnerDialog.getByText('Нов партньор', {
                exact: true
            })
        ).toBeVisible();

        console.log(
            'The dialog with the form for New Partner creation is open.'
        );
        //Name 
        let partnerNameString = `Test Partner ${Date.now()}`;

        let partnerNameInput = page.locator('#name-field');
        await expect(partnerNameInput).toBeVisible();
        await partnerNameInput.fill(partnerNameString);
        await expect(partnerNameInput).toHaveValue(partnerNameString);
        console.log("The input for Name has been filled");
        //Type
        let partnerType = page.locator('#partner-type-field');
        let partnerTypeSelect = partnerType.locator('xpath=../..');

        await expect(partnerType).toBeVisible();

        await partnerType.click();

        await page.getByText('Сервиз', { exact: true }).click();

        await expect(
            partnerTypeSelect.locator('.ant-select-selection-item')
        ).toHaveText('Сервиз');
        console.log("The drop down for Type has been filled");
        //Services

        let serviceDropdown = page.locator('#service-types-field');

        await serviceDropdown.click();

        let grindingOption = page
            .locator('.ant-select-item-option')
            .filter({ hasText: 'Шлайфане на глава' });

        await expect(grindingOption).toBeVisible();
        await grindingOption.click();

        await serviceDropdown.click();

        let oilChangeOption = page
            .locator('.ant-select-item-option')
            .filter({ hasText: 'Смяна на масло' });

        await expect(oilChangeOption).toBeVisible();
        await oilChangeOption.click();

        // Assertions
        let serviceSelect = page
            .locator('.ant-select')
            .filter({ has: page.locator('#service-types-field') });

        let selectedServices = serviceSelect.locator(
            '.ant-select-selection-overflow-item'
        ).filter({
            hasNot: page.locator('.ant-select-selection-search')
        });

        await expect(selectedServices).toHaveCount(2);

        await expect(selectedServices).toContainText([
            'Шлайфане на глава',
            'Смяна на масло'
        ]);
        console.log("The drop down for Services has been filled with exact 2 elements");
        await page.keyboard.press('Escape');
        //await expect(page.locator('#service-types-field')).toBeHidden();

        //Subscription Plan
        let subscriptionDropdown = page.locator('#subscription-tier-field');

        await subscriptionDropdown.click();

        await subscriptionDropdown.fill('Premium Ultra MAX');

        let premiumOption = page.getByText('Premium Ultra MAX', {
            exact: true
        });

        await expect(premiumOption).toBeVisible();
        await premiumOption.click();

        let subscriptionSelect = page
            .locator('.ant-select')
            .filter({ has: page.locator('#subscription-tier-field') });

        await expect(
            subscriptionSelect.locator('.ant-select-selection-item')
        ).toHaveText('Premium Ultra MAX');

        console.log('Subscription plan "Premium Ultra MAX" has been selected.');

        //Address
        // Address
        let addressField = page.locator('#address-field');

        await addressField.fill('Sofia, Bulgaria');

        await expect(addressField).toHaveValue('Sofia, Bulgaria');

        console.log('Address text has been entered.');

        // Wait for Google autocomplete suggestions
        let addressSuggestion = page.locator('.pac-item').first();

        await expect(addressSuggestion).toBeVisible({
            timeout: 10000
        });

        console.log('Address suggestion is visible.');

        await addressSuggestion.click();

        console.log('Address suggestion has been selected.');

        // Verify that the application no longer shows the address validation error
        let addressError = page.getByText('Моля, изберете адрес!', {
            exact: true
        });

        await expect(addressError).toBeHidden({
            timeout: 5000
        });

        console.log('Address has been successfully selected.');

        //Telephone
        let phoneField = page.locator('#phone-field');

        await phoneField.fill('+359888123456');

        console.log(
            'Phone field value:',
            await phoneField.inputValue()
        );

        console.log('The Telephone has been filled.');

        //Contact Person
        let contactPersonField = page.locator('#contact-person-field');

        await contactPersonField.fill('Petar Petrov');

        console.log(
            'Contact Person field value:',
            await contactPersonField.inputValue()
        );

        console.log('The Contact Person has been filled.');
        //Description
        let descriptionField = page.locator('#description-field');

        await descriptionField.fill('This is a test Create Partner');

        console.log(
            'Description field value:',
            await descriptionField.inputValue()
        );

        console.log('The Description has been filled.');

        //Logo - what should be the accseptable format?
        // --------------------------------------------------
        // Logo
        // --------------------------------------------------

        let logoInput = page.locator(
            'input[type="file"][name="file-upload"]'
        );

        await logoInput.setInputFiles(
            'test-data/images/test-partner-logo.svg'
        );

        console.log('Partner logo has been uploaded.');

        // --------------------------------------------------
        // Photo modal
        // --------------------------------------------------

        let visibleModals = page.locator('.ant-modal-wrap:visible');

        await expect(visibleModals).toHaveCount(2, {
            timeout: 15000
        });

        console.log('Photo modal is open.');

        let photoModal = page.locator('.ant-modal-wrap:visible').last();

        let photoSaveButton = photoModal.getByRole('button', {
            name: 'Запази'
        });

        await expect(photoSaveButton).toBeVisible();
        await expect(photoSaveButton).toBeEnabled();

        console.log('Photo Save button is visible and enabled.');

        await photoSaveButton.click();

        console.log('Photo Save button clicked.');

        // IMPORTANT:
        // Do NOT use editPhotoModal.toBeHidden()
        // because the locator may resolve to the remaining main modal.

        // Wait until only the Partner modal remains
        await expect(
            page.locator('.ant-modal-wrap:visible')
        ).toHaveCount(1, {
            timeout: 10000
        });

        console.log('Photo modal has been closed.');

        // --------------------------------------------------
        // Save Partner
        // --------------------------------------------------

        let savePartnerButton = page.locator('#save-button');

        await expect(savePartnerButton).toBeVisible({
            timeout: 15000
        });

        await expect(savePartnerButton).toBeEnabled();

        console.log('Main Partner Save button is visible and enabled.');

        await savePartnerButton.click();

        console.log('Partner form has been saved.');

        // --------------------------------------------------
        // Verify
        // --------------------------------------------------

        let createdPartner = page
            .locator('tr')
            .filter({ hasText: partnerNameString });

        await expect(createdPartner).toHaveCount(0);
        console.log('Test Partner was not successfully created.');

    });

});
