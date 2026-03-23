import React from 'react'
import Hero from '@/components/home/Hero'
import Counter from '@/components/home/Counter'
import Expertise from '@/components/home/Expertise'
import WhyChooseUs from '@/components/home/WhyChooseUs'
import Testimonials from '@/components/home/Testimonials'
import InstaUpdates from '@/components/home/InstaUpdates'
import Contact from '@/components/home/Contact'
import Projects from '@/components/home/Projects'
import OrbitInternships from '@/components/shared/OrbitInternships'

const Home = () => {
  return (
    <div>
      <Hero />
      <OrbitInternships />
      <Counter />
      <Expertise />
      <Projects />
      <WhyChooseUs />
      <Testimonials />
      <InstaUpdates />
      <Contact />
    </div>
  )
}

export default Home
