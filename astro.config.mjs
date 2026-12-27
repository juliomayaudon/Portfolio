import { defineConfig } from 'astro/config';
import node from '@astrojs/node';

// Node standalone adapter: builds a self-contained server that reads
// HOST and PORT from the environment, which is exactly what Railway provides.
export default defineConfig({
  output: 'server',
  adapter: node({ mode: 'standalone' }),
  // Used in canonical and social links. Change it when a custom domain is connected in Railway.
  site: 'https://juliomayaudon.up.railway.app',
  // Addresses of the previous version of the site, so links already shared keep working.
  redirects: {
    '/what-i-do': '/',
    '/projects': '/',
    '/experience': '/',
    '/stack': '/',
    '/projects/meduco': '/product/projects/meduco',
    '/projects/graviny': '/product/projects/graviny',
    '/projects/kalungi-abm-tool': '/product/projects/abm-tool',
    '/projects/acopio-venezuela': '/product/projects/acopio-venezuela',
    '/projects/abm-programs': '/revops/projects/abm-programs',
  },
});
