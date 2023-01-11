import { Head, Html, Main, NextScript } from 'next/document';
import { ServerStyleSheetDocument } from 'next-sanity/studio';

export default class Document extends ServerStyleSheetDocument {
  render() {
    return (
      <Html lang='en'>
        <Head />
        <body className='from-zinc-900 to-zinc-800 dark:bg-gradient-to-br'>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}
