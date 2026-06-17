import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'path';

const svSdk = resolve(__dirname, '../../../../seaverse-sdk');

export default defineConfig({
  base: './',
  plugins: [tailwindcss(), react()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
      '@seaverse/sdk/controls': resolve(svSdk, 'controls/index.ts'),
      '@seaverse/sdk/leaderboard': resolve(svSdk, 'leaderboard/index.ts'),
      '@seaverse/sdk/audio': resolve(svSdk, 'audio/index.ts'),
      '@seaverse/sdk/device': resolve(svSdk, 'device/index.ts'),
      '@seaverse/sdk/bridge': resolve(svSdk, 'bridge/index.ts'),
      '@seaverse/sdk/user': resolve(svSdk, 'user/index.ts'),
      '@seaverse/sdk/utils': resolve(svSdk, 'utils/index.ts'),
      '@seaverse/sdk/ai': resolve(svSdk, 'ai/index.ts'),
      '@seaverse/sdk': resolve(svSdk, 'index.ts'),
    },
  },
});
