import { defineConfig } from 'vite';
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

export default defineConfig({
  plugins: [
    react(),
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
});
