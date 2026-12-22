import { caseStudies, leadership } from '@/data/highlights'

const card = 'rounded-xl bg-white p-6 shadow-lg dark:bg-gray-800'

const CaseStudies = () => (
  <section id='work' className='py-8 md:py-16'>
    <div className='container mx-auto px-4' data-aos='fade-up'>
      <div className='mb-16 text-center'>
        <h2 className='section-title'>Case Studies</h2>
        <p className='section-subtitle'>The problem, what I did, and what came out of it.</p>
      </div>

      <div className='mx-auto grid max-w-5xl gap-8 md:grid-cols-2'>
        {caseStudies.map((study) => (
          <article key={study.title} className={card}>
            <p className='text-sm font-semibold text-blue-600 dark:text-blue-400'>{study.where}</p>
            <h3 className='mb-4 text-xl font-bold text-gray-800 dark:text-gray-200'>{study.title}</h3>
            <dl className='space-y-3 text-gray-600 dark:text-gray-400'>
              {[
                ['Problem', study.problem],
                ['What I did', study.work],
                ['Result', study.result],
              ]
                .filter(([, text]) => text)
                .map(([term, text]) => (
                  <div key={term}>
                    <dt className='font-semibold text-gray-800 dark:text-gray-200'>{term}</dt>
                    <dd>{text}</dd>
                  </div>
                ))}
            </dl>
          </article>
        ))}
      </div>

      <h3 className='mb-8 mt-16 text-center text-2xl font-bold text-gray-700 dark:text-gray-100'>Leadership</h3>
      <div className='mx-auto grid max-w-5xl gap-8 md:grid-cols-2'>
        {leadership.map((item) => (
          <div key={item.value} className={`${card} text-center`}>
            <p className='text-4xl font-bold text-blue-600 dark:text-blue-400'>{item.value}</p>
            <p className='mt-2 text-gray-600 dark:text-gray-400'>{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default CaseStudies
