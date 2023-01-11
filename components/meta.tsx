import Head from 'next/head';

export default function Meta() {
  return (
    <Head>
      <meta
        name='msapplication-TileColor'
        content='#000000'
        key='msapplication-TileColor'
      />
      <meta
        name='msapplication-config'
        content='/favicon/browserconfig.xml'
        key='msapplication-config'
      />
      <meta name='theme-color' content='#000' key='theme-color' />
      <link
        rel='apple-touch-icon'
        href='/favicon/apple-touch-icon.png'
        sizes='180x180'
        key='apple-touch-icon'
      />
      <link
        rel='icon'
        type='image/png'
        sizes='32x32'
        href='/favicon/favicon-32x32.png'
        key='icon32x32'
      />
      <link
        rel='icon'
        type='image/png'
        sizes='16x16'
        href='/favicon/favicon-16x16.png'
        key='icon16x16'
      />
      <link rel='manifest' href='/favicon/site.webmanifest' key='manifest' />
      <link
        rel='mask-icon'
        href='/favicon/safari-pinned-tab.svg'
        color='#000000'
        key='mask-icon'
      />
      <link
        rel='shortcut icon'
        href='/favicon/favicon.ico'
        key='shortcut icon'
      />
    </Head>
  );
}
