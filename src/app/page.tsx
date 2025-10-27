import Hero from '@/components/sections/home/Hero'
import Productshowcase from '@/components/sections/home/Productshowcase'
import About from '@/components/sections/home/About'
import Cta from '@/components/sections/home/Cta'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Productshowcase />
      <About />
      <Cta />
    </>
  )
}