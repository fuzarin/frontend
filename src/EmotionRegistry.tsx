'use client';

import * as React from 'react';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import { useServerInsertedHTML } from 'next/navigation';

/**
 * Registry para SSR do Emotion/MUI no Next App Router.
 * Garante que o HTML do server e do client usem as mesmas classes CSS.
 */
export default function EmotionRegistry({ children }: { children: React.ReactNode }) {
  // um cache por request (no client conserva)
  const [cache] = React.useState(() => {
    const c = createCache({ key: 'mui', prepend: true });
    // compat = true evita warnings com createEmotionServer em cenários mistos
    c.compat = true;
    return c;
  });

  useServerInsertedHTML(() => {
    // junta os estilos gerados até o momento e injeta no HTML do server
    const { inserted } = cache;
    const names = Object.keys(inserted);
    const styles = names.map((name) => inserted[name]).join(' ');
    return (
      <style
        key="mui-ssr"
        data-emotion={`${cache.key} ${names.join(' ')}`}
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: styles }}
      />
    );
  });

  return <CacheProvider value={cache}>{children}</CacheProvider>;
}
