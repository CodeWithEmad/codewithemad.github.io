import { memo } from 'react'
import Link from 'next/link'
import TimelineSection from './TimelineSection'
import ResumeItem from './ResumeItem'
import { ResumeData } from '@/types/resume'

interface ResumeLeftProps {
  data: ResumeData
}

const ResumeLeft = memo<ResumeLeftProps>(({ data }) => (
  <div>
    <h3 className='mb-6 text-2xl font-bold text-gray-800 dark:text-gray-100'>Education</h3>
    <TimelineSection>
      {data.education.map((edu, index) => (
        <ResumeItem
          key={index}
          title={edu.title}
          organization={edu.organization}
          date={edu.date}
          description={edu.description}
        />
      ))}
    </TimelineSection>

    <h3 className='mb-4 mt-12 text-2xl font-bold text-gray-800 dark:text-gray-100'>Certificates</h3>
    <ul className='timeline-list'>
      {data.certificates.items.map((certificate) => (
        <li key={certificate}>{certificate}</li>
      ))}
    </ul>
    <Link
      href={data.certificates.url}
      className='mt-3 inline-block text-blue-600 hover:underline'
      target='_blank'
      rel='noopener noreferrer'
    >
      Verify on LinkedIn
    </Link>

    <h3 className='mb-4 mt-12 text-2xl font-bold text-gray-800 dark:text-gray-100'>Languages</h3>
    <ul className='timeline-list'>
      <li>English: fluent</li>
      <li>German: A1, learning toward B1</li>
      <li>Persian: native</li>
    </ul>
  </div>
))

ResumeLeft.displayName = 'ResumeLeft'

export default ResumeLeft
