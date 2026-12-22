'use client'

import { projects } from '@/data/projects'
import { ProjectCard } from './ProjectCard'

const Projects = () => {
  return (
    <section id='projects' className='py-8 md:py-16'>
      <div className='container mx-auto px-4' data-aos='fade-up'>
        <div className='mb-16 text-center'>
          <h2 className='section-title'>Projects</h2>
          <p className='section-subtitle'>Open-source tools I built.</p>
        </div>

        <div className='mx-auto grid max-w-5xl gap-8 md:grid-cols-2 lg:grid-cols-3'>
          {projects.map((project, index) => (
            <div key={index} className='h-full' data-aos='fade-up' data-aos-delay={index * 100}>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
