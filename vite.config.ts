import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import path from 'path';
import fs from 'fs';
import {defineConfig, loadEnv} from 'vite';

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');

  let firebaseConfigStr = "{}";
  try {
    const configPath = path.resolve(__dirname, 'firebase-applet-config.json');
    if (fs.existsSync(configPath)) {
      firebaseConfigStr = fs.readFileSync(configPath, 'utf8');
    }
  } catch (e) {
    console.warn('Could not load firebase-applet-config.json');
  }

  return {
    plugins: [
      react(), 
      tailwindcss(),
      VitePWA({
        registerType: 'autoUpdate',
        workbox: {
          maximumFileSizeToCacheInBytes: 5 * 1024 * 1024
        },
        manifest: {
          name: 'HD Chinese',
          short_name: 'HD Chinese',
          description: 'Học tiếng Trung phồn thể & Luyện thi TOCFL',
          theme_color: '#fbf8f3',
          background_color: '#fbf8f3',
          display: 'standalone',
          icons: [
            {
              src: '/hd-icon.svg',
              sizes: 'any',
              type: 'image/svg+xml',
              purpose: 'any maskable'
            }
          ]
        }
      })
    ],
    define: {
      // Không đưa khóa AI vào mã chạy trên trình duyệt (ai mở web cũng đọc được).
      '__FIREBASE_CONFIG__': firebaseConfigStr
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      host: '0.0.0.0',
      port: 3000,
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
