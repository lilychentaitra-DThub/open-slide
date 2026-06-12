import type { OpenSlideConfig } from '@open-slide/core';

const openSlideConfig: OpenSlideConfig = {
  // GitHub Pages serves the site under /<repo-name>/; local dev stays at /.
  base: process.env.GITHUB_PAGES_BASE ?? '/',
};

export default openSlideConfig;
