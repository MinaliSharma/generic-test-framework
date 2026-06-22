import { ProjectConfig } from '../../../core/types';

/**
 * Everything specific to QSC lives here. Core never sees this file.
 * When Manish or Anjali build their adapter, this is the file they
 * copy into their own tests/<project-name>/ folder and fill in
 * their own values.
 *
 * Actual values come from environment variables (see .env), never
 * hardcoded here — this file is committed to git, .env is not.
 */
export const qscConfig: ProjectConfig = {
  baseURL: process.env.QSC_BASE_URL ?? '',
  credentials: {
    username: process.env.QSC_USERNAME ?? '',
    password: process.env.QSC_PASSWORD ?? '',
  },
};
