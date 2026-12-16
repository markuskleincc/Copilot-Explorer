import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { jsxI18nPlugin } from './scripts/vite-plugin-jsx-i18n';

function clarityHeadPlugin(projectId: string | undefined): Plugin {
  const cleanId = projectId?.trim();
  return {
    name: 'clarity-head-snippet',
    transformIndexHtml(html) {
      if (!cleanId) return html;
      const snippet = `    <script type="text/javascript">
      (function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
      })(window, document, "clarity", "script", "${cleanId}");
    </script>`;
      return html.replace('</head>', `${snippet}\n  </head>`);
    },
  };
}

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const clarityId = command === 'build' ? env.VITE_CLARITY_PROJECT_ID : undefined;

  return {
    base: './',
    plugins: [jsxI18nPlugin(), react(), tailwindcss(), clarityHeadPlugin(clarityId)],
  };
});
