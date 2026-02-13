import { test, expect } from '@playwright/test';

test.describe('Tenant Isolation', () => {
    test('should route to correct tenant', async ({ page }) => {
        // Use X-Apex-Tenant header injection to bypass local DNS and Clerk host issues
        await page.setExtraHTTPHeaders({ 'X-Apex-Tenant': 'tenant-a.localhost:3000' });
        await page.goto('http://127.0.0.1:3000');

        await expect(page.locator('h1')).toContainText('Tenant: tenant-a');

        await page.setExtraHTTPHeaders({ 'X-Apex-Tenant': 'tenant-b.localhost:3000' });
        await page.goto('http://127.0.0.1:3000');
        await expect(page.locator('h1')).toContainText('Tenant: tenant-b');
    });

    // To test data isolation strictly, we'd need to mock Auth or seed data.
    // For this integration test, we verify the Middleware Routing + UI.
    // Full data isolation is verified by our unit/script tests (verify-rls.ts).
});
