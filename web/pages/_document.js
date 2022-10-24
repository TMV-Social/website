import Document, {Html, Head, Main, NextScript} from 'next/document';

export default class MyDocument extends Document {
  render() {
    return (
      <Html lang="en">
        <Head />
        <body className="dark:bg-gradient-to-br from-zinc-900 to-zinc-800">
          <Main />
          <div id="modal" />
          <NextScript />
        </body>
      </Html>
    );
  }
}
