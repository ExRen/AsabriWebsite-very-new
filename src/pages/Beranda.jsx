import React from 'react'
import Hero from '../components/sections/Hero'
import QuickAccess from '../components/sections/QuickAccess'
import NewsSection from '../components/sections/NewsSection'
import ContactPanel from '../components/layout/ContactPanel'

const Beranda = () => {
  return (
    <div>
      <Hero />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <QuickAccess />
        <NewsSection />
        <ContactPanel />
      </div>
    </div>
  )
}

export default Beranda