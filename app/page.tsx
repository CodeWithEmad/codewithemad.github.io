import Hero from '@/components/Hero'
import About from '@/components/About'
import CaseStudies from '@/components/CaseStudies'
import Writing from '@/components/Writing'
import Resume from '@/components/Resume'
import Projects from '@/components/Projects'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import BackToTop from '@/components/BackToTop'
import Header from '@/components/Header'

export default function Home() {
  return (
    <>
      <Header />
      <main className='xl:pl-20'>
        <Hero />
        <About />
        <CaseStudies />
        <Resume />
        <Projects />
        <Writing />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
