import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const MIME_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.json': 'application/json',
};

export default defineConfig(() => {
  return {
    plugins: [
      {
        name: 'serve-static-game',
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            const urlPath = (req.url || '/').split('?')[0];
            if (
              urlPath === '/' ||
              urlPath === '/index.html' ||
              urlPath.startsWith('/js/') ||
              urlPath.startsWith('/css/') ||
              urlPath.startsWith('/assets/')
            ) {
              const rel = urlPath === '/' ? 'index.html' : urlPath.slice(1);
              const filePath = path.resolve(__dirname, rel);
              if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
                const ext = path.extname(filePath).toLowerCase();
                res.statusCode = 200;
                res.setHeader('Content-Type', MIME_TYPES[ext] || 'application/octet-stream');
                res.end(fs.readFileSync(filePath));
                return;
              }
            }
            next();
          });
        },
        closeBundle(error?: Error): void {
          if (error) return;
          const distDir = path.resolve(__dirname, 'dist');
          const assetsDir = path.resolve(__dirname, 'assets');
          const distAssets = path.resolve(distDir, 'assets');
          if (fs.existsSync(distDir) && fs.existsSync(assetsDir)) {
            fs.cpSync(assetsDir, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    build: {
      rollupOptions: {
        external: [/^three(\/.*)?$/],
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
