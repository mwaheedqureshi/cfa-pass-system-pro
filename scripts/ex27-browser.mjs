import { createRequire } from 'node:module';
import assert from 'node:assert';
const { chromium } = createRequire(import.meta.url)(
  process.env.PLAYWRIGHT_PATH || 'playwright',
);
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
    let downloads = 0;
    p.on('response', (r) => {
      if (r.url().endsWith('/__exam_local') && r.request().method() === 'GET')
        downloads++;
    });
    await p.goto(
      'http://127.0.0.1:' + (process.argv[2] || 5173) + '/cfa-pass-system-pro/',
    );
    await p.locator('a.card[href*="exam-questions"]').click();
    const button = (name) => p.getByRole('button', { name, exact: true });
    const file = () => p.locator('input[type=file]').first();
    await button('Settings').waitFor();
    assert.equal(await file().count(), 0);
    if (process.env.EXAM_PUBLIC) {
      assert.equal(downloads, 0);
      assert.equal(await p.locator('input[type=password]').count(), 0);
      const cards = p.locator('article').filter({ has: p.locator('h3') });
      const totals = [32, 557, 412, 597, 362, 637, 225, 26, 26, 26];
      assert.equal(await cards.count(), totals.length);
      for (const [i, n] of totals.entries())
        await cards
          .nth(i)
          .getByText('Practice All (' + n + ')', { exact: true })
          .waitFor();
      await button('Practice All (412)').click();
      await button('Last question').click();
      await p.getByText(/Question 412 of 412/).waitFor();
      await p.locator('button.block').first().click();
      await button('Bookmark').click();
      await button('Pause and Exit').click();
      await button('Resume Session').click();
      await p.getByText(/Question 412 of 412/).waitFor();
      await p.route('**/exam-data/**', (r) => r.abort());
      await p.reload();
      await p.getByText(/Question 412 of 412/).waitFor();
      await p.locator('button.block[aria-pressed=true]').waitFor();
      await button('Check Answer').click();
      await button('Finish Study Session').click();
      await button('← Back to Exam Questions 2027').click();
      await button('Start full mock').click();
      await button('Submit Session 1').click();
      await button('Resume Session').click();
      await button('Submit Exam').click();
      await p.getByText('0/180 · 0.0%', { exact: true }).waitFor();
      console.log(
        'Fresh public bank, cached study, full simulation passed',
        totals,
      );
      return;
    }
    if (process.env.EXAM_AUTO) {
      assert.equal(downloads, 1);
      const base = new URL(p.url());
      assert.equal(
        (await p.request.head(base.origin + '/__exam_local')).status(),
        403,
      );
      assert.equal(
        (
          await p.request.head(
            base.origin + '/cfa-pass-system-pro/.local-research/ex27/bank.json',
          )
        ).status(),
        403,
      );
      const income = p.locator('article').filter({
        has: p.getByRole('heading', { name: 'Fixed Income', exact: true }),
      });
      await income.getByText(/^Practice All \(/).click();
      await p.locator('button.block').first().click();
      await button('Check Answer').click();
      await button('Finish Study Session').click();
      await button('← Back to Exam Questions 2027').click();
      await p.reload();
      await income.getByText(/1 attempted/).waitFor();
      assert.equal(downloads, 1);
      await p.route('**/__exam_local', (r) => r.abort());
      await p.reload();
      await p.getByText(/Offline with cached data/).waitFor();
      await income.getByText(/1 attempted/).waitFor();
      console.log(
        'Discovery, access controls, topic practice and offline cache passed',
      );
      return;
    }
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
    await button('Settings').click();
    await file().setInputFiles(fixture);
    await p.getByText('Imported 2 questions on this device.').waitFor();
    await p.getByLabel('Search questions').fill('Fixture');
    await p.locator('#exam-builder input[type=number]').fill('2');
    await button('Start custom exam').click();
    await button('A. Alpha').click();
    assert(!(await p.getByText('Test solution').count()));
    await button('Bookmark').click();
    await button('Next question').click();
    await button('Pause and Exit').click();
    await p.reload();
    await button('Resume Session').click();
    await button('B. Beta').click();
    await button('Submit Exam').click();
    await p.getByText('1/2 · 50.0%', { exact: true }).waitFor();
    await button('Practice incorrect & unanswered').click();
    await button('B. Beta').click();
    await button('Check Answer').click();
    await p.getByText('Test solution').waitFor();
    await button('Finish Study Session').click();
    await button('← Back to Exam Questions 2027').click();
    await button('Settings').click();
    await file().setInputFiles(fixture);
    await p.getByText('Imported 2 questions on this device.').waitFor();
    await button('Remove question bank').click();
    await p.getByText('Library removed.').waitFor();
    if (!process.env.EXAM_BANK) return;
    p.setDefaultTimeout(60000);
    if (process.env.EXAM_BASELINE) {
      await file().setInputFiles(process.env.EXAM_BASELINE);
      await p.getByText(/Imported \d+ questions/).waitFor();
      await p.getByLabel('Search questions').fill('Premium Practice Pack');
      await p.locator('#exam-builder input[type=number]').fill('2');
      await button('Start custom exam').click();
      await button('Bookmark').click();
      await button('Flag for review').click();
      await p.getByLabel('Confidence').selectOption('High');
      await p.locator('button.block').first().click();
      await button('Pause and Exit').click();
      await button('Settings').click();
    }
    const begin = Date.now();
    await file().setInputFiles(process.env.EXAM_BANK);
    await p.getByText(/Imported \d+ questions/).waitFor();
    console.log('Import ms', Date.now() - begin);
    if (process.env.EXAM_BASELINE) {
      await p.reload();
      await button('Resume Session').click();
      await p.locator('button.block[aria-pressed=true]').waitFor();
      await p
        .locator('img[alt^=Original]')
        .first()
        .evaluate((img) => img.decode());
      await button('Submit Exam').click();
      await button('← Back to Exam Questions 2027').click();
      await button('Settings').click();
      await file().setInputFiles(process.env.EXAM_BANK);
      await p.getByText(/Imported \d+ questions/).waitFor();
      await p.reload();
      await button('Study matches').waitFor();
      console.log(
        await p.evaluate(async () => {
          const db = await new Promise((resolve) => {
            const r = globalThis.indexedDB.open('exam-questions-2027');
            r.onsuccess = () => resolve(r.result);
          });
          const query = (store, key) =>
            new Promise((resolve) => {
              const t = db.transaction(store).objectStore(store);
              const r = key ? t.get(key) : t.count();
              r.onsuccess = () => resolve(r.result);
            });
          const progress = await query('progress', 'local');
          if (
            !progress.marks.length ||
            !progress.runs.length ||
            !progress.runs[0].entries[0].flag ||
            progress.runs[0].entries[0].rating !== 'High'
          )
            throw Error('Progress lost');
          return [
            await query('items'),
            await query('images'),
            await globalThis.navigator.storage.estimate(),
          ];
        }),
      );
      assert.equal(
        await button('Settings').getAttribute('aria-expanded'),
        'true',
      );
      const saved = p.waitForEvent('download');
      await button('Export progress').click();
      await p
        .getByLabel('Restore progress')
        .setInputFiles(await (await saved).path());
      await p.getByText('Restored examination progress.').waitFor();
    }
    console.log(
      await p.locator('[role=status]').innerText(),
      await p.evaluate(() => globalThis.document.documentElement.scrollWidth),
    );
    const generate = Date.now();
    await p.getByRole('button', { name: /Simulation/ }).click();
    await button('Submit Session 1').waitFor();
    console.log('Generation ms', Date.now() - generate);
    await button('Submit Session 1').click();
    await button('Resume Session').click();
    await button('Submit Exam').click();
    await p.getByText('0/180 · 0.0%', { exact: true }).waitFor();
    await button('← Back to Exam Questions 2027').click();
    if (process.env.EXAM_BASELINE)
      await p
        .getByLabel('Search questions')
        .fill('Premium Practice Pack image');
    await button('Study matches').click();
    await p.locator('img[alt^=Original]').first().waitFor();
    await button('Enlarge scan').first().click();
    await button('Fit scan').first().click();
    await p.setViewportSize({ width: 1440, height: 900 });
    await p
      .locator('img[alt^=Original]')
      .first()
      .evaluate((img) => img.decode());
    await p.locator('button.block').first().click();
    await button('Check Answer').click();
    await p.locator('img[alt^="Original answer"]').first().waitFor();
    console.log('passed');
  } finally {
    await b.close();
  }
})();
