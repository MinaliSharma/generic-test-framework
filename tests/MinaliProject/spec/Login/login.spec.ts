import { test, expect } from '../../../../core/base';
import { qscConfig } from '../../config/qsc.config';

test.use({ projectConfig: qscConfig });

test('QSC login test @UI', async ({ page, projectConfig }) => {
  // strips any trailing slash so we never end up with "//login"
  const baseURL = projectConfig.baseURL.replace(/\/+$/, '');
  await page.goto(baseURL + '/login');
  await page.fill('#username', projectConfig.credentials.username);
  await page.fill('#password', projectConfig.credentials.password);
  await page.click('#loginBtn');

  // TODO: replace with a real assertion once you know the
  // post-login page element/URL
  await expect(page).toHaveURL(/dashboard/);
});
