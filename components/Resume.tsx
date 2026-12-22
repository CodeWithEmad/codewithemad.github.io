import { memo } from 'react'
import Link from 'next/link'
import ResumeLeft from './resume/ResumeLeft'
import ResumeRight from './resume/ResumeRight'
import { resumeData } from '@/data/resume'

const Resume = memo(() => {
  return (
    <section id='resume' className='py-8 md:py-16'>
      <div className='container mx-auto px-4' data-aos='fade-up'>
        <div className='mb-16 text-center'>
          <h2 className='section-title'>Resume</h2>
          <p className='section-subtitle'>
            <Link href='/resume' className='text-blue-600 hover:underline'>
              Full CV as PDF
            </Link>
          </p>
        </div>

        <div className='mx-auto max-w-3xl space-y-12'>
          <ResumeRight data={resumeData} />
          <ResumeLeft data={resumeData} />
        </div>
      </div>
    </section>
  )
})

Resume.displayName = 'Resume'

export default Resume
