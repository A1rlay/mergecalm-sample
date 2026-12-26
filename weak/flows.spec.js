import { expect, test } from '@playwright/test'
import { url } from '../flow.js'
test('signup', async ({ page }) => {
  await page.goto(url('signup'))
  await page.getByLabel('Email').fill('new@example.com')
  await page.getByLabel('Password').fill('long-enough')
  await page.getByRole('button', { name: 'Create account' }).click()
  await expect(page.getByText('Account created')).toBeVisible()
})
test('signin', async ({ page }) => {
  await page.goto(url('signin'))
  await page.getByLabel('Email').fill('kim@example.com')
  await page.getByLabel('Password').fill('right-horse')
  await page.getByRole('button', { name: 'Sign in' }).click()
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible()
})
test('checkout', async ({ page }) => {
  await page.goto(url('checkout'))
  await page.getByLabel('Coupon').fill('SAVE10')
  await page.getByRole('button', { name: 'Apply' }).click()
  await page.getByRole('button', { name: 'Pay' }).click()
  await expect(page.getByText('Payment complete')).toBeVisible()
})
test('invite', async ({ page }) => {
  await page.goto(url('invite'))
  await page.getByLabel('Email').fill('sam@example.com')
  await page.getByRole('button', { name: 'Invite member' }).click()
  await expect(page.getByText('Invite sent')).toBeVisible()
})
test('cancel', async ({ page }) => {
  await page.goto(url('cancel'))
  await page.getByRole('button', { name: 'Cancel plan' }).click()
  await expect(page.getByText('Plan cancelled')).toBeVisible()
})
