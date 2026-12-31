// @ts-check
import { defineConfig } from 'astro/config';

// `site` is the public address, used for canonical links and social previews. The energy-devices page
// replaced the energy-and-design page in December 2026; its old address forwards to the new one.
export default defineConfig({
  site: 'https://mohamedshatarah.github.io',
  devToolbar: { enabled: false },
  redirects: { '/projects/energy-and-design/': '/projects/energy-devices/' },
});
