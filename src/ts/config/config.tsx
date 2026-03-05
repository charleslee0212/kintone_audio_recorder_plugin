import css from '@/css/tailwind.css?inline';
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './app';
import { PortalContext } from '@/context/potalContext';

(function (PLUGIN_ID) {
  const rootEl = document.getElementById('config-root') as HTMLElement;
  const configuration = kintone.plugin.app.getConfig(PLUGIN_ID);

  if (!rootEl) return;

  const shadowRoot = rootEl.attachShadow({ mode: 'open' });
  const mountEl = document.createElement('div');
  shadowRoot.appendChild(mountEl);

  const propertyRules = (
    css.match(/@property\s+[\s\S]+?\{[\s\S]+?\}/g) || []
  ).join('\n');
  if (propertyRules) {
    const docStyle = document.createElement('style');
    docStyle.textContent = propertyRules;
    document.head.appendChild(docStyle);
  }

  const style = document.createElement('style');
  style.textContent = css;
  shadowRoot.appendChild(style);

  const root = createRoot(mountEl);

  root.render(
    <React.StrictMode>
      <PortalContext.Provider value={mountEl}>
        <App configuration={configuration} />
      </PortalContext.Provider>
    </React.StrictMode>,
  );
})(kintone.$PLUGIN_ID);
