import { defineConfig, loadEnv } from 'vite';
import { handleContact } from './api/_mail.js';
import react from '@vitejs/plugin-react';

/**
 * React app: src/ (entry index.html).
 * Static files: public/ (images, PDFs, fonts) are served as-is.
 *
 * The archived app reads the slug from location.pathname. Serve its shared
 * entry without redirecting the browser or intercepting nested assets.
 */
function toolPages() {
  return (req, _res, next) => {
    req.url = req.url?.replace(/^\/tools\/[a-z0-9-]+\/?(?=\?|$)/, '/pages/tool.html');
    next();
  };
}

/** Dev only: answer POST /api/contact the same way the Vercel function does (reads .env.local). */
function contactApi(env) {
  return (req, res, next) => {
    if (req.url?.split('?')[0] !== '/api/contact') return next();
    const reply = (status, body) => {
      res.statusCode = status;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify(body));
    };
    if (req.method !== 'POST') return reply(405, { ok: false, error: 'method_not_allowed' });
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 20000) req.destroy();
    });
    req.on('end', async () => {
      let payload = {};
      try {
        payload = JSON.parse(raw || '{}');
      } catch {
        /* handled as missing fields */
      }
      const { status, body } = await handleContact(payload, env);
      reply(status, body);
    });
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    {
      name: 'contact-api',
      configureServer(server) {
        server.middlewares.use(contactApi({ ...process.env, ...loadEnv(mode, process.cwd(), '') }));
      },
    },
    {
      name: 'legacy-tool-pages',
      configureServer(server) {
        server.middlewares.use(toolPages());
      },
      configurePreviewServer(server) {
        server.middlewares.use(toolPages());
      },
    },
  ],
  // Only scan the React entry for dependencies (not the standalone tool pages in public/).
  optimizeDeps: { entries: ['index.html'] },
  server: { port: 3000 },
  preview: { port: 4173 },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    // Keep the React bundle apart from the legacy tool bundle in public/assets.
    assetsDir: 'static',
  },
}));
