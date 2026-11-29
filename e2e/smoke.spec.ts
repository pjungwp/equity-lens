import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const pages = ['/', '/learn', '/learn/understand-ai-bias', '/assess', '/assess/quiz/recognize-harm', '/apply/question', '/apply/teach', '/article', '/evidence', '/about', '/settings']

for (const path of pages) {
  test(`${path} renders with no serious accessibility violations`, async ({ page }) => {
    await page.goto(path)
    await expect(page.locator('main h1, main legend').first()).toBeVisible()
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
    const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')
    expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(' | ')}`)).toEqual([])
  })
}

test('dark theme has no contrast violations on key pages', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' })
  for (const path of ['/', '/learn/understand-ai-bias', '/apply/question']) {
    await page.goto(path)
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
    const results = await new AxeBuilder({ page }).withRules(['color-contrast']).analyze()
    expect(results.violations.flatMap((v) => v.nodes.map((n) => n.target.join(' ')))).toEqual([])
  }
})

test('shows the version in About and the More menu', async ({ page }) => {
  await page.goto('/about')
  await expect(page.getByText(/Version \d+\.\d+\.\d+/).first()).toBeVisible()
  await page.getByRole('banner').getByRole('button', { name: 'More' }).click()
  await expect(page.getByRole('banner').getByText(/Version \d+\.\d+\.\d+/)).toBeVisible()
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
  await page.getByRole('button', { name: 'Copy prompt' }).first().click()
  await expect(page.getByRole('textbox', { name: /^Prompt/ })).toHaveValue(/.{50,}/)
  expect(external).toEqual([])
})

test('share dialog shows a locally generated QR code and makes no external requests', async ({ page }) => {
  const external: string[] = []
  page.on('request', (r) => {
    if (new URL(r.url()).hostname !== 'localhost') external.push(r.url())
  })
  await page.goto('/')
  await page.getByRole('button', { name: 'Share' }).click()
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
  await page.getByRole('button', { name: 'Download' }).click()
  await expect(page.getByRole('dialog', { name: 'Download the app' })).toBeVisible()
})

test('manifest is installable: PNG icons at 192 and 512', async ({ request }) => {
  const m = await (await request.get('/manifest.webmanifest')).json()
  const sizes = m.icons.map((i: { sizes: string }) => i.sizes)
  expect(sizes).toEqual(expect.arrayContaining(['192x192', '512x512']))
  for (const i of m.icons) expect((await request.get(i.src)).ok()).toBe(true)
})

const widths = [320, 360, 390, 412, 600, 720, 768, 900, 1024, 1280, 1920]
const auditPages = ['/', '/learn', '/learn/recognize-harm/pulse-oximetry', '/assess', '/assess/quiz/comprehensive', '/apply/question', '/apply/reflect/prompt-builder', '/apply/teach/narrative-auditor', '/apply/connect/plain-language', '/evidence', '/about', '/settings']

test.describe('responsive layout', () => {
  test.skip(({ isMobile }) => isMobile, 'viewport widths are set explicitly')
  for (const width of widths) {
    test(`no horizontal overflow at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 })
      const overflowing: string[] = []
      for (const path of auditPages) {
        await page.goto(path)
        await page.locator('main h1, main legend').first().waitFor()
        const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
        if (over > 0) overflowing.push(`${path} (+${over}px)`)
      }
      expect(overflowing).toEqual([])
    })
  }

  test('header keeps title, Download, Share and More visible at 320px', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 })
    await page.goto('/')
    const header = page.getByRole('banner')
    for (const name of ['Download', 'Share', 'More']) await expect(header.getByRole('button', { name })).toBeVisible()
    await expect(header.getByText('Equity Lens', { exact: true })).toBeVisible()
    await header.getByRole('button', { name: 'More' }).click()
    await expect(page.getByRole('group', { name: 'Text size' })).toBeVisible()
  })

  test('info button opens About', async ({ page }) => {
    await page.setViewportSize({ width: 412, height: 800 })
    await page.goto('/')
    await page.getByRole('banner').getByRole('link', { name: 'About' }).click()
    await expect(page.getByRole('heading', { level: 1, name: 'About Equity Lens' })).toBeVisible()
  })

  test('folding or unfolding keeps typed text, selected answers and lecture position', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 780 })
    await page.goto('/apply/question/language-auditor')
    await page.getByRole('textbox', { name: 'Text to review' }).fill('She is quiet and pleasant.')
    await page.setViewportSize({ width: 884, height: 1000 })
    await expect(page.getByRole('textbox', { name: 'Text to review' })).toHaveValue('She is quiet and pleasant.')
    await expect(page.getByText(/Potential review points/)).toBeVisible()

    await page.goto('/assess/quiz/take-action')
    await page.getByRole('radio').nth(1).check()
    await page.setViewportSize({ width: 360, height: 780 })
    await expect(page.getByRole('radio').nth(1)).toBeChecked()
    await page.getByRole('button', { name: 'Submit answer' }).click()
    await page.setViewportSize({ width: 884, height: 1000 })
    await expect(page.getByRole('heading', { name: 'Explanation' })).toBeVisible()

    await page.goto('/learn/recognize-harm/pulse-oximetry')
    await page.setViewportSize({ width: 360, height: 780 })
    await expect(page).toHaveURL(/pulse-oximetry/)
    await expect(page.getByRole('progressbar', { name: 'Module progress' })).toHaveAttribute('aria-valuenow', '2')
  })
})

test('pillar (i) shows a short description on tap and hover, and tool instructions collapse', async ({ page }) => {
  await page.goto('/')
  const info = page.getByRole('button', { name: 'About Connect' })
  await info.click()
  await expect(page.getByRole('tooltip')).toContainText('reviewed multilingual materials')
  await page.keyboard.press('Escape')
  await expect(page.getByRole('tooltip')).toHaveCount(0)
  await page.getByRole('button', { name: 'About Teach' }).hover()
  await expect(page.getByRole('tooltip')).toContainText('Build teaching materials')
  await page.goto('/apply/question')
  const how = page.locator('details', { hasText: 'How to use' })
  await expect(how).toHaveAttribute('open', '')
  await how.locator('summary').click()
  await expect(how).not.toHaveAttribute('open', '')
})

test('landing page fits without scrolling on phones, the Fold and laptops', async ({ page }) => {
  for (const [w, h] of [[320, 568], [360, 640], [360, 780], [390, 844], [884, 1104], [1024, 768], [1366, 768]]) {
    await page.setViewportSize({ width: w, height: h })
    await page.goto('/')
    await expect(page.getByRole('link', { name: /Start here/ })).toBeVisible()
    const m = await page.evaluate(() => {
      const main = document.getElementById('main')!
      return { page: document.documentElement.scrollHeight - innerHeight, main: main.scrollHeight - main.clientHeight }
    })
    expect(m, `${w}x${h}`).toEqual({ page: 0, main: 0 })
  }
})

test('header Apply jumps to the four pillars on Home', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 })
  await page.goto('/learn')
  await page.getByRole('banner').getByRole('link', { name: 'Apply' }).click()
  await expect(page).toHaveURL(/\/#apply$/)
  await expect(page.getByRole('heading', { level: 2, name: 'Apply' })).toBeInViewport()
  await page.goto('/apply')
  await expect(page).toHaveURL(/\/#apply$/)
})

test('install dialog shows steps for every device, starting with this one', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('banner').getByRole('button', { name: 'Download' }).click()
  const d = page.getByRole('dialog', { name: 'Download the app' })
  await d.getByRole('tab', { name: /iPhone/ }).click()
  await expect(d.getByText('Add to Home Screen').first()).toBeVisible()
  await d.getByRole('tab', { name: /Android/ }).click()
  await expect(d.getByRole('heading', { name: 'Samsung Internet' })).toBeVisible()
})

test('Steps 1–2 fold away, stay folded on return, and the tools fill the space', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 700 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Hide steps 1–2' }).click()
  await expect(page.getByRole('link', { name: /Begin Learning/ })).toHaveCount(0)
  await expect(page.getByRole('link', { name: /Learn/ }).first()).toBeVisible()
  await page.reload()
  const show = page.getByRole('button', { name: /Show/ })
  await expect(show).toBeVisible()
  const m = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight)
  expect(m).toBeLessThanOrEqual(0)
  await show.click()
  await expect(page.getByRole('link', { name: /Begin Learning/ })).toBeVisible()
})
