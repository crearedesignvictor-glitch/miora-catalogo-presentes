import { defineConfig, type Plugin } from 'vite';

function openGraphAbsoluteUrlPlugin(): Plugin {
  const env =
    (globalThis as { process?: { env?: Record<string, string | undefined> } })
      .process?.env ?? {};
  const rawOrigin =
    env.VITE_SITE_URL ||
    (env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`
      : env.VERCEL_URL
        ? `https://${env.VERCEL_URL}`
        : '');
  const origin = rawOrigin.replace(/\/+$/, '');

  return {
    name: 'open-graph-absolute-url',
    transformIndexHtml(html) {
      if (!origin) return html;
      return html.replace(
        /(property="og:image"|name="twitter:image") content="(\/[^"]+)"/g,
        `$1 content="${origin}$2"`,
      );
    },
  };
}

export default defineConfig({
  plugins: [openGraphAbsoluteUrlPlugin()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
    hmr: false,
  },
  preview: {
    host: '0.0.0.0',
    port: 3000,
  },
  build: {
    outDir: 'dist',
  },
});
