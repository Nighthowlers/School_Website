import React from 'react'
import SEO from '../components/common/SEO'
import HeroSlider from '../features/home/HeroSlider'
import FeaturesGrid from '../features/home/FeaturesGrid'
import AcademicStages from '../features/home/AcademicStages'

/**
 * Homepage Route View Component
 * Assembles the Hero slider, USPs grid, and Academics stage layout.
 */
export default function Home() {
  return (
    <>
      {/* SEO Document Head */}
      <SEO />

      <main className="flex-grow">
        {/* Hero Banner Area */}
        <HeroSlider />

        {/* School Pillars / USPs */}
        <FeaturesGrid />

        {/* Academic Stage Overview cards */}
        <AcademicStages />
      </main>
    </>
  )
}
