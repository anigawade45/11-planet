import React from 'react'
import { Hero, Counter, Expertise, WhyChooseUs, Testimonials, InstaUpdates } from '@/components/home'
import StarField from '@/components/shared/StarField'

const Home = () => {
  return (
    <div className="relative overflow-hidden">
      <StarField />
      <Hero />
      <Counter />
      <Expertise />
      {/* <Projects /> */}
      <WhyChooseUs />
      <Testimonials />
      <InstaUpdates />
      {/* <Contact /> */}
    </div>
  )
}

export default Home
