import { Hero } from '@/app/components/sections/Hero'
import { Services } from '@/app/components/sections/Services'
import { About } from '@/app/components/sections/About'
import { Testimonials } from '@/app/components/sections/Testimonials'
import { Contact } from '@/app/components/sections/Contact'
import WhatsAppButton from './components/ui/WhatsAppButton'

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <About />
      <Testimonials />
      <Contact />
      <WhatsAppButton />
    </>
  )
}