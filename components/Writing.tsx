import { writing } from '@/data/highlights'

const Writing = () => (
  <section id='writing' className='py-8 md:py-16'>
    <div className='container mx-auto px-4' data-aos='fade-up'>
      <div className='mb-16 text-center'>
        <h2 className='section-title'>Writing</h2>
        <p className='section-subtitle'>Notes on Kubernetes, GitLab and the tools I build.</p>
      </div>

      <ul className='mx-auto max-w-3xl space-y-4'>
        {writing.map((post) => (
          <li key={post.url}>
            <a
              href={post.url}
              target='_blank'
              rel='noopener noreferrer'
              className='block rounded-xl bg-white p-6 shadow-lg transition-all duration-300 hover:scale-105 dark:bg-gray-800'
            >
              <span className='text-sm text-gray-600 dark:text-gray-400'>{post.date}</span>
              <span className='block text-lg font-semibold text-gray-800 dark:text-gray-200'>{post.title}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  </section>
)

export default Writing
