import { createRequire } from 'node:module';
import assert from 'node:assert';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH || 'playwright');
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROME_PATH,
    headless: true,
    args: ['--disable-background-networking'],
  });
  try {
    const p = await b.newPage({ viewport: { width: 390, height: 844 } });
    p.setDefaultTimeout(15000);
    p.on('pageerror', (err) => console.log(err.message));
    p.on('dialog', (d) => d.accept());
    await p.route('**/*', (r) =>
      r.request().url().startsWith('http://127.0.0.1:')
        ? r.continue()
        : r.abort(),
    );
    await p.goto(
      'http://127.0.0.1:' + (process.argv[2] || 5173) + '/cfa-pass-system-pro/',
    );
    await p.locator('a.card[href*="exam-questions"]').click();
    const button = (name) => p.getByRole('button', { name, exact: true });
    const file = () => p.locator('input[type=file]').first();
    const fixture = {
      name: 'test.json',
      mimeType: 'application/json',
      buffer: Buffer.from(
        JSON.stringify({
          version: 1,
          questions: [1, 2].map((n) => ({
            id: 'demo' + n,
            topic: 'Economics',
            document: 'test',
            year: 2027,
            provider: 'Fixture',
            page: 1,
            number: n,
            stem: 'Test item ' + n,
            options: ['Alpha', 'Beta', 'Gamma'],
            key: 1,
            status: 'Verified',
            explanation: 'Test solution',
          })),
        }),
      ),
    };
    await file().setInputFiles(fixture);
    await p.getByText('Imported 2 questions on this device.').waitFor();
    await p.locator('input[type=number]').fill('2');
    await button('Start custom exam').click();
    await button('A. Alpha').click();
    assert(!(await p.getByText('Test solution').count()));
    await button('Bookmark').click();
    await button('Next').click();
    await button('Pause').click();
    await p.reload();
    await button('Resume examination').click();
    await button('B. Beta').click();
    await button('Submit attempt').click();
    await p.getByText('1/2 · 50.0%', { exact: true }).waitFor();
    await button('Practice incorrect & unanswered').click();
    await button('B. Beta').click();
    await button('Submit answer').click();
    await p.getByText('Test solution').waitFor();
    await button('Submit attempt').click();
    await button('Back to centre').click();
    await file().setInputFiles(fixture);
    await p.getByText('Imported 2 questions on this device.').waitFor();
    await button('Remove library').click();
    await p.getByText('Library removed.').waitFor();
    if (!process.env.EXAM_BANK) return;
    await file().setInputFiles(process.env.EXAM_BANK);
    await p.getByText(/Imported \d+ questions/).waitFor();
    console.log(
      await p.locator('[role=status]').innerText(),
      await p.evaluate(() => globalThis.document.documentElement.scrollWidth),
    );
    await p.getByRole('button', { name: /Simulation/ }).click();
    await button('Submit session').click();
    await button('Resume examination').click();
    await button('Submit attempt').click();
    await p.getByText('0/180 · 0.0%', { exact: true }).waitFor();
    await button('Back to centre').click();
    await button('Study matches').click();
    await p.locator('img[alt^=Original]').waitFor();
    await p.locator('button.block').first().click();
    await button('Submit answer').click();
    await p.locator('img[alt^="Original answer"]').waitFor();
    console.log('passed');
  } finally {
    await b.close();
  }
})();
