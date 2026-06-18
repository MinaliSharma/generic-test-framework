/**
 * Every project's config (QSC, Manish's project, Anjali's project)
 * must match this shape. This is the "contract" between core and
 * each adapter — core only ever depends on this interface, never
 * on a specific project's actual values.
 */
export interface ProjectConfig {
  baseURL: string;
  credentials: {
    username: string;
    password: string;
  };
}
