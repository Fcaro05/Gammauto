import React from 'react'
import HeroSection from '../components/HeroSection'
import FeaturesSection from '../components/FeaturesSection'
import CtaSection from '../components/CtaSection'

export default function Home() {
    return (
        <div className="content-wrapper">
            <HeroSection />
            <FeaturesSection />
            <CtaSection />
        </div>
    )
}
