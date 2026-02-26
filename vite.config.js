import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import { fileURLToPath } from 'url'
import path from 'path'

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    proxy: {
      '/api': {
        target: 'https://eeriest-asymptotically-sherie.ngrok-free.dev',
        changeOrigin: true,
        secure: false, // Switching back to false to be safer with proxying
        ws: true,
        headers: {
          'ngrok-skip-browser-warning': '69420'
        }
      },
      '/uploads': {
        target: 'https://eeriest-asymptotically-sherie.ngrok-free.dev',
        changeOrigin: true,
        secure: false,
        headers: {
          'ngrok-skip-browser-warning': '69420'
        }
      }
    }
  }
})
