import { test as base } from '@playwright/test';
import { ProjectConfig } from './types';

/**
 * This is the "input interface" piece of the architecture.
 * Each test file calls test.use({ projectConfig: someConfig })
 * to plug in its own project's config — core never has to know
 * which project it's running.
 */
export const test = base.extend<{ projectConfig: ProjectConfig }>({
  projectConfig: [
    {
      baseURL: '',
      credentials: { username: '', password: '' },
    },
    { option: true },
  ],
});

export { expect } from '@playwright/test';
