import Alert from './alert';
import Footer from './footer';
import Meta from './meta';
import React from 'react';
import Router from 'next/router';

// Track client-side page views with Segment
Router.events.on('routeChangeComplete', (url) => {
  window.analytics.page(url);
});

export default function Layout({preview, children}) {
  return (
    <>
      <Meta />
      <div className="min-h-screen">
        <Alert preview={preview} />
        <main>{children}</main>
      </div>
      <Footer />
    </>
  );
}
