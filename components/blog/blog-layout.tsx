import React from 'react'

import Footer from '../footer'
import Meta from '../meta'
import Alert from './alert'

export default function BlogLayout({ preview, children }) {
  return (
    <>
      <Meta />
      <div className="min-h-screen">
        <Alert preview={preview} />
        <main>{children}</main>
      </div>
      <Footer />
    </>
  )
}
