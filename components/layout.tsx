import React from 'react'

import Alert from './blog/alert'
import Footer from './footer'
import Meta from './meta'
import HeroSection from './sections/HeroSection'

export default function Layout({ preview, children }) {
  return (
    <>
      <Meta />
      <div className="min-h-screen">
        <Alert preview={preview} />
        <HeroSection />
        <main>{children}</main>
      </div>
      <Footer />
    </>
  )
}
