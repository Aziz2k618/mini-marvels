import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const storeUrl = env.VITE_WOOCOMMERCE_URL;

  return {
    plugins: [react()],
    base: '/mini-marvels/',
    server: storeUrl
      ? {
          proxy: {
            '/woo-store-api': {
              target: storeUrl,
              changeOrigin: true,
              rewrite: (path) => path.replace(/^\/woo-store-api/, ''),
            },
          },
        }
      : undefined,
  };
})
