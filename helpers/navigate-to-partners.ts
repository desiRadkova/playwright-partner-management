import { Page, expect } from '@playwright/test';

export async function navigateToCreatePartner(page: Page) {

    // --------------------------------------------------
    // Navigate to Partners
    // --------------------------------------------------

    let partnersMenuItem = page.locator('#partners-menu-item');

    await partnersMenuItem.locator('..').hover();

    await expect(partnersMenuItem).toBeVisible();

    await partnersMenuItem.click();

    await expect(page).toHaveURL(/partners/);

    console.log(
        'Successfully navigated to Partners:',
        page.url()
    );

    // --------------------------------------------------
    // Localization check
    // --------------------------------------------------

    let englishNewPartner = page.getByText('New partner', {
        exact: true
    });

    let bulgarianNewPartner = page.getByText('Нов партньор', {
        exact: true
    });

    let englishCount = await englishNewPartner.count();
    let bulgarianCount = await bulgarianNewPartner.count();

    console.log(
        'Initial "New partner" count:',
        englishCount
    );

    console.log(
        'Initial "Нов партньор" count:',
        bulgarianCount
    );

    if (englishCount > 0) {

        console.warn(
            '⚠️ POTENTIAL LOCALIZATION BUG: "New partner" is initially displayed in English.'
        );

        await expect(bulgarianNewPartner).toBeVisible({
            timeout: 15000
        });

        console.warn(
            '⚠️ Localization changed from "New partner" to "Нов партньор".'
        );

    } else {

        await expect(bulgarianNewPartner).toBeVisible({
            timeout: 15000
        });

        console.log(
            'Partner button is displayed in the expected Bulgarian language.'
        );
    }
}
