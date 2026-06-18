import { test, expect } from '../../core/base';
import { projectConfig } from './_template.config';

test.use({ projectConfig });

// Tag with @UI / @API / @Functional / @Load / @Responsive so the
// structured workflow (run-tests.yml) and --grep filtering can find it.
test('TODO: describe your test @UI', async ({ page, projectConfig }) => {
  await page.goto(projectConfig.baseURL);

  // TODO: your steps here, using projectConfig.credentials etc.

  // TODO: a real assertion
  await expect(page).toHaveURL(/.*/);
});
