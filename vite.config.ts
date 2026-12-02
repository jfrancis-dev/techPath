import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  if (command === 'build' && mode === 'production') {
    const { VITE_BACKEND_URL } = loadEnv(mode, process.cwd());
    let apiUrl: URL;
    try {
      apiUrl = new URL(VITE_BACKEND_URL);
    } catch {
      throw new Error('Set VITE_BACKEND_URL to the HTTPS origin of the TechPath API.');
    }
    if (apiUrl.protocol !== 'https:' || apiUrl.username || apiUrl.password || apiUrl.pathname !== '/'
      || apiUrl.search || apiUrl.hash || ['localhost', '127.0.0.1', '[::1]'].includes(apiUrl.hostname)) {
      throw new Error('VITE_BACKEND_URL must be a public HTTPS origin.');
    }
  }

  return {
    server: { port: 3000 },
    plugins: [
      react({
        babel: { plugins: [['babel-plugin-react-compiler']] },
      }),
      tailwindcss(),
    ],
  };
})
