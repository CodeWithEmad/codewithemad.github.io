import Link from 'next/link'
import { Github, Linkedin } from 'lucide-react'
import XIcon from './XIcon'
import { powers } from '@/data/highlights'

const button = 'inline-block rounded-full px-6 py-3 font-medium transition-colors duration-300'

const Hero = () => {
  return (
    <section
      id='hero'
      className="relative flex min-h-screen flex-col justify-center bg-[url('/images/hero-background.jpeg')] bg-cover bg-right bg-no-repeat py-16"
    >
      <div className='absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/30 dark:from-gray-900 dark:via-gray-900/85 dark:to-gray-900/10 max-lg:to-white/80 dark:max-lg:to-gray-900/80'></div>

      <div className='container relative z-10 mx-auto px-6 max-lg:text-center' data-aos='fade' data-aos-duration='1000'>
        <div className='max-w-2xl max-lg:mx-auto'>
          <h1 className='mb-4 text-6xl font-bold text-gray-900 dark:text-white md:text-7xl'>Emad Rad</h1>
          <p className='mb-4 text-2xl font-semibold text-blue-700 dark:text-blue-400 md:text-3xl'>
            Software Engineer and Technical Lead
          </p>
          <p className='mb-8 text-xl text-gray-800 dark:text-gray-100'>
            From a database query to a Kubernetes cluster, I design it, build it and keep it running.
          </p>

          <dl className='mb-8 grid gap-x-8 gap-y-4 border-y border-gray-300 py-6 dark:border-gray-700 sm:grid-cols-2'>
            {powers.map((power) => (
              <div key={power.title}>
                <dt className='text-lg font-bold text-gray-900 dark:text-white'>{power.title}</dt>
                <dd className='text-gray-600 dark:text-gray-300'>{power.text}</dd>
              </div>
            ))}
          </dl>

          <div className='flex flex-wrap items-center gap-4 max-lg:justify-center'>
            <a href='/resume/' className={`${button} bg-blue-600 text-white hover:bg-blue-700`}>
              View my CV
            </a>
            <a href='#contact' className={`${button} border border-blue-600 text-blue-700 dark:text-blue-300`}>
              Contact me
            </a>
            <SocialLink href='https://github.com/codewithemad' icon={<Github size={24} />} label='GitHub' />
            <SocialLink
              href='https://www.linkedin.com/in/emadehsanrad/'
              icon={<Linkedin size={24} />}
              label='LinkedIn'
            />
            <SocialLink href='https://x.com/CodeWithEmad' icon={<XIcon />} label='X' />
          </div>
        </div>
      </div>
    </section>
  )
}

const SocialLink = ({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) => (
  <Link
    href={href}
    target='_blank'
    rel='noopener noreferrer'
    aria-label={label}
    className='text-2xl text-gray-700 transition-colors duration-300 hover:text-blue-600 dark:text-gray-200 dark:hover:text-blue-400'
  >
    {icon}
  </Link>
)

export default Hero
