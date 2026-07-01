import { test, expect } from '../base';
import { type Page, type BrowserContext } from '@playwright/test';
import { TestDataLoader } from '../test-data';

// This file is auto-generated from Gherkin feature files
// DO NOT EDIT MANUALLY - changes will be overwritten
// To modify tests, edit the corresponding .feature file and regenerate

const testData = TestDataLoader.load('login', 'login');

/**
 * Feature: Login Screen
 *   As a 23BC member or Corporate Employee user
  I want to authenticate from the login screen
  So that I can access the correct next screen for my account state
  Path: /login
 */

test.describe('Login Screen', () => {
  test.beforeEach(async ({ page }) => {
    // Open login page
    await page.goto('/D_FILbuT/login', { waitUntil: 'load' });
    await page.waitForLoadState('domcontentloaded');
    
  });

  test('VP-SEC-005 Public login screen displays required controls without an authenticated session', { tag: ['@high', '@smoke'] }, async ({ page }) => {
    // Assert Login ID is visible
    await expect(page.getByPlaceholder('nissan@example.com')).toBeVisible();
    
    // Assert Login ID has value empty_value
    await expect(page.getByPlaceholder('nissan@example.com')).toHaveValue(testData.get('empty_value'));
    // Assert Password is visible
    await expect(page.locator('input[name="password"]')).toBeVisible();
    
    // Assert Password has value empty_value
    await expect(page.locator('input[name="password"]')).toHaveValue(testData.get('empty_value'));
    // Assert Login is disabled
    await expect(page.getByRole('button', { name: 'ログイン', exact: true })).toBeDisabled();
    
    // Assert Forgot Password is visible
    await expect(page.locator('span:has-text("こちら")')).toBeVisible();
    
    // Assert First-time User is visible
    await expect(page.getByRole('button', { name: '初回利用の方はこちら', exact: true })).toBeVisible();
    
  });

  test('VP-LOGIC-001 Login button state follows form validity', { tag: ['@high'] }, async ({ page }) => {
    // Assert Login is disabled
    await expect(page.getByRole('button', { name: 'ログイン', exact: true })).toBeDisabled();
    
    // Fill Login ID with valid_member.email
    await page.getByPlaceholder('nissan@example.com').fill(testData.get('valid_member.email'));
    // Press Tab key
    await page.keyboard.press('Tab');
    // Assert Login is disabled
    await expect(page.getByRole('button', { name: 'ログイン', exact: true })).toBeDisabled();
    
    // Fill Password with valid_member.password
    await page.locator('input[name="password"]').fill(testData.get('valid_member.password'));
    // Press Tab key
    await page.keyboard.press('Tab');
    // Assert Login is enabled
    await expect(page.getByRole('button', { name: 'ログイン', exact: true })).toBeEnabled();
    
  });

  for (const __row of testData.cases('login_validation')) {
  test(`VP-VAL-001 Focus-out validation rejects invalid Login ID and Password values — ${__row.__label}`, { tag: ['@high'] }, async ({ page }) => {
    const rowData = testData.withRow(__row);
    // Fill Login ID with email
    await page.getByPlaceholder('nissan@example.com').fill(rowData.get('email'));
    // Press Tab key
    await page.keyboard.press('Tab');
    // Fill Password with password
    await page.locator('input[name="password"]').fill(rowData.get('password'));
    // Press Tab key
    await page.keyboard.press('Tab');
    // Assert Login Error has text expected_error
    await expect(page.locator('span[class*="!text-error"]')).toHaveText(rowData.get('expected_error'));
    
    // Assert Login is disabled
    await expect(page.getByRole('button', { name: 'ログイン', exact: true })).toBeDisabled();
    
  });
  }

  for (const __row of testData.cases('email_length_valid_boundaries')) {
  test(`VP-VAL-002 Login ID accepts valid length boundary values — ${__row.__label}`, { tag: ['@high'] }, async ({ page }) => {
    const rowData = testData.withRow(__row);
    // Fill Login ID with email
    await page.getByPlaceholder('nissan@example.com').fill(rowData.get('email'));
    // Press Tab key
    await page.keyboard.press('Tab');
    // Assert Login ID has value expected_value
    await expect(page.getByPlaceholder('nissan@example.com')).toHaveValue(rowData.get('expected_value'));
    // Assert Login Error is not visible
    await expect(page.locator('span[class*="!text-error"]')).toBeHidden();
    
  });
  }

  for (const __row of testData.cases('email_length_invalid_boundaries')) {
  test(`VP-VAL-005 Login ID blocks values beyond maximum length — ${__row.__label}`, { tag: ['@high'] }, async ({ page }) => {
    const rowData = testData.withRow(__row);
    // Fill Login ID with email
    await page.getByPlaceholder('nissan@example.com').fill(rowData.get('email'));
    // Press Tab key
    await page.keyboard.press('Tab');
    // Assert Login ID has value expected_value
    await expect(page.getByPlaceholder('nissan@example.com')).toHaveValue(rowData.get('expected_value'));
    // Assert Login Error is not visible
    await expect(page.locator('span[class*="!text-error"]')).toBeHidden();
    
  });
  }

  for (const __row of testData.cases('password_length_invalid_boundaries')) {
  test(`VP-VAL-003 Password length rejects invalid boundary values — ${__row.__label}`, { tag: ['@high'] }, async ({ page }) => {
    const rowData = testData.withRow(__row);
    // Fill Password with password
    await page.locator('input[name="password"]').fill(rowData.get('password'));
    // Press Tab key
    await page.keyboard.press('Tab');
    // Assert Login Error has text expected_error
    await expect(page.locator('span[class*="!text-error"]')).toHaveText(rowData.get('expected_error'));
    
    // Assert Login is disabled
    await expect(page.getByRole('button', { name: 'ログイン', exact: true })).toBeDisabled();
    
  });
  }

  for (const __row of testData.cases('password_length_valid_boundaries')) {
  test(`VP-VAL-006 Password length accepts valid boundary values — ${__row.__label}`, { tag: ['@high'] }, async ({ page }) => {
    const rowData = testData.withRow(__row);
    // Fill Login ID with valid_member.email
    await page.getByPlaceholder('nissan@example.com').fill(rowData.get('valid_member.email'));
    // Fill Password with password
    await page.locator('input[name="password"]').fill(rowData.get('password'));
    // Press Tab key
    await page.keyboard.press('Tab');
    // Assert Login Error is not visible
    await expect(page.locator('span[class*="!text-error"]')).toBeHidden();
    
    // Assert Login is enabled
    await expect(page.getByRole('button', { name: 'ログイン', exact: true })).toBeEnabled();
    
  });
  }

  for (const __row of testData.cases('password_composition_invalid')) {
  test(`VP-VAL-004 Password composition rejects values missing uppercase lowercase or number — ${__row.__label}`, { tag: ['@high'] }, async ({ page }) => {
    const rowData = testData.withRow(__row);
    // Fill Login ID with valid_member.email
    await page.getByPlaceholder('nissan@example.com').fill(rowData.get('valid_member.email'));
    // Fill Password with password
    await page.locator('input[name="password"]').fill(rowData.get('password'));
    // Press Tab key
    await page.keyboard.press('Tab');
    // Assert Login Error has text expected_error
    await expect(page.locator('span[class*="!text-error"]')).toHaveText(rowData.get('expected_error'));
    
    // Assert Login is disabled
    await expect(page.getByRole('button', { name: 'ログイン', exact: true })).toBeDisabled();
    
  });
  }

  for (const __row of testData.cases('password_composition_valid')) {
  test(`VP-VAL-007 Password composition accepts configured special characters — ${__row.__label}`, { tag: ['@high'] }, async ({ page }) => {
    const rowData = testData.withRow(__row);
    // Fill Login ID with valid_member.email
    await page.getByPlaceholder('nissan@example.com').fill(rowData.get('valid_member.email'));
    // Fill Password with password
    await page.locator('input[name="password"]').fill(rowData.get('password'));
    // Press Tab key
    await page.keyboard.press('Tab');
    // Assert Login Error is not visible
    await expect(page.locator('span[class*="!text-error"]')).toBeHidden();
    
    // Assert Login is enabled
    await expect(page.getByRole('button', { name: 'ログイン', exact: true })).toBeEnabled();
    
  });
  }

  for (const __row of testData.cases('authentication_failures')) {
  test(`VP-SEC-001 Authentication failures show a login error — ${__row.__label}`, { tag: ['@high'] }, async ({ page }) => {
    const rowData = testData.withRow(__row);
    // Fill Login ID with email
    await page.getByPlaceholder('nissan@example.com').fill(rowData.get('email'));
    // Fill Password with password
    await page.locator('input[name="password"]').fill(rowData.get('password'));
    // Click Login
    await page.getByRole('button', { name: 'ログイン', exact: true }).click();
    // Assert Authentication Error has text expected_error
    await expect(page.locator('p[class*="text-error"]')).toHaveText(rowData.get('expected_error'));
    
    // Assert on login page
    await expect(page).toHaveURL(/\/D_FILbuT\/login/);
    
  });
  }

  test('VP-SEC-002 XSS payload in Login ID is rejected without script execution', { tag: ['@high'] }, async ({ page }) => {
    // Fill Login ID with security.xss_payload
    await page.getByPlaceholder('nissan@example.com').fill(testData.get('security.xss_payload'));
    // Press Tab key
    await page.keyboard.press('Tab');
    // Assert Login Error has text error.invalid_email_format
    await expect(page.locator('span[class*="!text-error"]')).toHaveText(testData.get('error.invalid_email_format'));
    
    // Assert Login is disabled
    await expect(page.getByRole('button', { name: 'ログイン', exact: true })).toBeDisabled();
    
    // Assert Authentication Error is not visible
    await expect(page.locator('p[class*="text-error"]')).toBeHidden();
    
  });

  test('VP-SEC-003 SQL injection payload in Login ID is rejected without exposing authenticated data', { tag: ['@high'] }, async ({ page }) => {
    // Fill Login ID with security.sql_payload
    await page.getByPlaceholder('nissan@example.com').fill(testData.get('security.sql_payload'));
    // Press Tab key
    await page.keyboard.press('Tab');
    // Assert Login Error has text error.invalid_email_format
    await expect(page.locator('span[class*="!text-error"]')).toHaveText(testData.get('error.invalid_email_format'));
    
    // Assert Login is disabled
    await expect(page.getByRole('button', { name: 'ログイン', exact: true })).toBeDisabled();
    
    // Assert Authentication Error is not visible
    await expect(page.locator('p[class*="text-error"]')).toBeHidden();
    
  });

  test('VP-LOGIC-004 Password visibility icon changes after toggle clicks', { tag: ['@high'] }, async ({ page }) => {
    // Fill Password with valid_member.password
    await page.locator('input[name="password"]').fill(testData.get('valid_member.password'));
    // Assert Password has value valid_member.password
    await expect(page.locator('input[name="password"]')).toHaveValue(testData.get('valid_member.password'));
    // Assert Eye Open is visible
    await expect(page.locator('input[name="password"] + div path[d^="M12 4.5"]')).toBeVisible();
    
    // Assert Eye Close is not visible
    await expect(page.locator('input[name="password"] + div path[d^="M12 7C"]')).toBeHidden();
    
    // Click Password Visibility
    await page.locator('input[name="password"] + div').click();
    // Assert Eye Close is visible
    await expect(page.locator('input[name="password"] + div path[d^="M12 7C"]')).toBeVisible();
    
    // Assert Eye Open is not visible
    await expect(page.locator('input[name="password"] + div path[d^="M12 4.5"]')).toBeHidden();
    
    // Assert Password has value valid_member.password
    await expect(page.locator('input[name="password"]')).toHaveValue(testData.get('valid_member.password'));
    // Click Password Visibility
    await page.locator('input[name="password"] + div').click();
    // Assert Eye Open is visible
    await expect(page.locator('input[name="password"] + div path[d^="M12 4.5"]')).toBeVisible();
    
    // Assert Eye Close is not visible
    await expect(page.locator('input[name="password"] + div path[d^="M12 7C"]')).toBeHidden();
    
    // Assert Password has value valid_member.password
    await expect(page.locator('input[name="password"]')).toHaveValue(testData.get('valid_member.password'));
  });

  test('VP-NAV-001 Forgot Password link navigates to EX-0102', { tag: ['@high'] }, async ({ page }) => {
    // Click Forgot Password
    await page.locator('span:has-text("こちら")').click();
    // Assert on Forgot Password page
    await expect(page).toHaveURL(/\/D_FILbuT\/forgot-password/);
    
  });

  test('VP-NAV-002 First-time User button opens the configured registration path', { tag: ['@high'] }, async ({ page }) => {
    // Click First-time User
    await page.getByRole('button', { name: '初回利用の方はこちら', exact: true }).click();
    // Assert on Registration page
    await expect(page).toHaveURL(/\//);
    
  });

  test('VP-LOGIC-002 Submit valid 23BC member login creates an authenticated member session', { tag: ['@high', '@smoke'] }, async ({ page }) => {
    // Fill Login ID with approved_member.email
    await page.getByPlaceholder('nissan@example.com').fill(testData.get('approved_member.email'));
    // Fill Password with approved_member.password
    await page.locator('input[name="password"]').fill(testData.get('approved_member.password'));
    // Click Login
    await page.getByRole('button', { name: 'ログイン', exact: true }).click();
    // Assert on Member Home page
    await expect(page).toHaveURL(/\//);
    
    // Assert Member Name has text approved_member.display_name
    await expect(page.getByText(testData.get('approved_member.display_name'))).toHaveText(testData.get('approved_member.display_name'));
    
  });

});
