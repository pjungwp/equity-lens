import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const pages = ['/', '/learn', '/learn/understand-ai-bias', '/assess', '/assess/quiz/recognize-harm', '/apply', '/apply/bias-lab', '/apply/governance', '/evidence', '/about', '/settings']

for (const path of pages) {
  test(`${path} renders with no serious accessibility violations`, async ({ page }) => {
    await page.goto(path)
    await expect(page.locator('main h1, main legend').first()).toBeVisible()
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
    const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')
    expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(' | ')}`)).toEqual([])
  })
}

test('dark theme has no contrast violations on the home page and Bias Lab', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' })
  for (const path of ['/', '/apply/bias-lab']) {
    await page.goto(path)
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
    const results = await new AxeBuilder({ page }).withRules(['color-contrast']).analyze()
    expect(results.violations.flatMap((v) => v.nodes.map((n) => n.target.join(' ')))).toEqual([])
  }
})

test('shows the version in the header', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByText(/^v\d+\.\d+\.\d+$/).filter({ visible: true })).toHaveCount(1)
})

test('offers a reload when a newer build is deployed', async ({ page }) => {
  await page.route('**/version.json*', (route) => route.fulfill({ json: { version: '9.9.9', build: 'newer-build' } }))
  await page.goto('/')
  await expect(page.getByText('Version 9.9.9 is available.')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Reload now' })).toBeVisible()
})

test('stays quiet when the deployed build matches', async ({ page }) => {
  await page.goto('/')
  await page.waitForResponse((r) => r.url().includes('/version.json'))
  await expect(page.getByRole('button', { name: 'Reload now' })).toHaveCount(0)
})

test('a learner can finish a module check and see mastery by objective', async ({ page }) => {
  await page.goto('/assess/quiz/take-action')
  for (let i = 0; i < 3; i++) {
    await page.getByRole('radio').first().check()
    await page.getByRole('button', { name: 'Submit answer' }).click()
    await page.getByRole('button', { name: /Next question|See results/ }).click()
  }
  await expect(page.getByRole('heading', { name: 'Mastery by learning objective' })).toBeVisible()
})

test('AI prompt button creates a copyable prompt and the app makes no AI calls', async ({ page }) => {
  const external: string[] = []
  page.on('request', (r) => {
    const u = new URL(r.url())
    if (u.hostname !== 'localhost') external.push(u.hostname)
  })
  await page.goto('/apply/reflect/reflection')
  await page.getByRole('button', { name: /^Create prompt/ }).first().click()
  await expect(page.getByRole('textbox', { name: /Copy this into/ })).toHaveValue(/.{50,}/)
  expect(external).toEqual([])
})

test('share dialog shows a locally generated QR code and makes no external requests', async ({ page }) => {
  const external: string[] = []
  page.on('request', (r) => {
    if (new URL(r.url()).hostname !== 'localhost') external.push(r.url())
  })
  await page.goto('/')
  await page.locator('button:visible', { hasText: /^Share$/ }).or(page.getByRole('button', { name: 'Share (QR code)' })).first().click()
  const dialog = page.getByRole('dialog', { name: 'Share Equity Lens' })
  await expect(dialog.getByRole('img', { name: /QR code for http:\/\/localhost:4174\// })).toBeVisible()
  const download = page.waitForEvent('download')
  await dialog.getByRole('button', { name: 'Download QR code' }).click()
  expect((await download).suggestedFilename()).toBe('equity-lens-qr.png')
  const results = await new AxeBuilder({ page }).include('dialog').analyze()
  expect(results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => v.id)).toEqual([])
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  expect(external).toEqual([])
})

test('download button offers to install the app', async ({ page }) => {
  await page.goto('/')
  await page.locator('button:visible', { hasText: /^Download app$/ }).or(page.getByRole('button', { name: 'Download the app' })).first().click()
  await expect(page.getByRole('dialog', { name: 'Download the app' })).toBeVisible()
})

test('manifest is installable: PNG icons at 192 and 512', async ({ request }) => {
  const m = await (await request.get('/manifest.webmanifest')).json()
  const sizes = m.icons.map((i: { sizes: string }) => i.sizes)
  expect(sizes).toEqual(expect.arrayContaining(['192x192', '512x512']))
  for (const i of m.icons) expect((await request.get(i.src)).ok()).toBe(true)
})
