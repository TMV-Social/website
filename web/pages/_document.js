import Document, {Html, Head, Main, NextScript} from 'next/document';

export default class MyDocument extends Document {
  render() {
    return (
      <Html lang="en">
        <Head />
        <body className="dark:bg-gradient-to-r from-zinc-900 via-slate-800 to-slate-900">
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}
