import { pillars } from '@/data/highlights'

const About = () => {
  return (
    <section id='about' className='py-8 md:py-16'>
      <div className='container mx-auto px-4' data-aos='fade-up'>
        <div className='mb-12 text-center'>
          <h2 className='section-title'>What I Do</h2>
          <p className='mx-auto max-w-3xl text-lg text-gray-600 dark:text-gray-300'>
            8+ years building and running software, from database queries to Kubernetes clusters to the team around
            them.
          </p>
        </div>

        <div className='mx-auto grid max-w-5xl gap-8 md:grid-cols-2'>
          {pillars.map((pillar) => (
            <article key={pillar.title} className='rounded-xl bg-white p-6 shadow-lg dark:bg-gray-800'>
              <h3 className='mb-2 text-xl font-bold text-gray-800 dark:text-gray-100'>{pillar.title}</h3>
              <p className='mb-4 text-gray-600 dark:text-gray-400'>{pillar.text}</p>
              <ul className='flex flex-wrap gap-2'>
                {pillar.skills.map((skill) => (
                  <li
                    key={skill}
                    className='rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className='mx-auto mt-8 max-w-3xl text-center text-gray-600 dark:text-gray-400'>
          Open source is part of how I work: I contribute upstream and publish tools of my own.
        </p>
      </div>
    </section>
  )
}

export default About
