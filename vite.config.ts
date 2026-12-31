
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  const projectDir = import.meta.dirname;

  return {
    plugins: [
      react(),
      tailwindcss(),

      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',

        closeBundle(error?: Error): void {
          if (error) return;

          const distDir = path.resolve(projectDir, 'dist');
          const srcAssets = path.resolve(projectDir, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');

          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {
              recursive: true,
              force: true,
            });
          }
        },
      },
    ],

    optimizeDeps: {
      include: [
        'react',
        'react-dom',
        'react-dom/client',
        'lucide-react',
      ],
    },

    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(projectDir, '.'),
      },
    },

    server: {
      host: '0.0.0.0',
      port: 3000,
      strictPort: true,

      // Allow all hostnames for temporary LocalTunnel demos.
      allowedHosts: true,

      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
