import React from 'react'
import { motion } from 'framer-motion'
import { Hero, Counter, Expertise, WhyChooseUs, Testimonials, InstaUpdates } from '@/features/home/components'
import StarField from '@/components/shared/StarField'
import useSEO from '@/hooks/useSEO'

const Home = () => {
  useSEO('Home', 'Welcome to 11-Planet, a movement dedicated to hands-on learning, research, and tech engineering opportunities.')

  return (
    <motion.main
      id="home-page-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="relative overflow-hidden"
      role="main"
    >
      <StarField />
      <Hero />
      <Counter />
      <Expertise />
      {/* <Projects /> */}
      <WhyChooseUs />
      <Testimonials />
      <InstaUpdates />
      {/* <Contact /> */}
    </motion.main>
  )
}

export default Home
