import css from '@/css/tailwind.css?inline';
import { ConfigSettings } from '@/lib/types';
import { defaultButton } from '@/lib/utils';
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './app';
import { KintoneRecordField } from '@kintone/rest-api-client';
import { PortalContext } from '@/context/potalContext';

(function (PLUGIN_ID) {
  kintone.events.on('app.record.detail.show', (event) => {
    const { record } = event;
    const configuration: ConfigSettings =
      kintone.plugin.app.getConfig(PLUGIN_ID);
    console.log(configuration);

    const { attachment_field, button_el } = configuration;

    const files = record[attachment_field] as KintoneRecordField.File;

    if (!attachment_field || !button_el) return;

    const buttonEl =
      button_el === defaultButton
        ? kintone.app.record.getHeaderMenuSpaceElement()
        : kintone.app.record.getSpaceElement(button_el);

    if (!buttonEl) return;

    const shadowRoot = buttonEl.attachShadow({ mode: 'open' });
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

    console.log(files);

    root.render(
      <React.StrictMode>
        <PortalContext.Provider value={mountEl}>
          <App
            attachment={attachment_field}
            buttonEl={button_el}
            files={files}
          />
        </PortalContext.Provider>
      </React.StrictMode>,
    );

    return event;
  });
})(kintone.$PLUGIN_ID);
