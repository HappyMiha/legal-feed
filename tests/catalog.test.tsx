import assert from 'node:assert/strict';
import {test} from 'node:test';
import {renderToStaticMarkup} from 'react-dom/server';
import {I18nProvider} from '../src/i18n/client';
import {locales} from '../src/i18n/core';
import Landing from '../src/features/landing';
import {productNavigationCopy} from '../vendor/catalog/index';

test('public navigation follows the Feed language and keeps Legal Feed current', () => {
  for (const locale of locales) {
    const html = renderToStaticMarkup(
      <I18nProvider signedIn={false} initialLocale={locale}>
        <Landing />
      </I18nProvider>,
    );
    const copy = productNavigationCopy[locale === 'en' ? 'en-CH' : locale];
    assert.ok(html.includes(copy.title));
    assert.ok(html.includes(copy.opens));
    assert.match(html, /aria-current="true"><strong>Legal Feed<\/strong>/);
    assert.doesNotMatch(html, /href="https:\/\/legalfeed\.helveticlens\.ch/);
    assert.match(html, /href="https:\/\/legal\.helveticlens\.ch\/"/);
  }
});
