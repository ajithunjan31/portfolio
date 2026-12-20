import { experience } from '../../data/index.js'
import Reveal from '../ui/Reveal.jsx'
import Section from '../ui/Section.jsx'

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="grid max-w-2xl gap-6">
        {experience.map((job, i) => (
          <Reveal key={job.title} delay={i * 80} className="grid gap-1 sm:grid-cols-[8rem_1fr] sm:gap-4">
            <time className="text-[0.95rem] text-muted">{job.when}</time>
            <div>
              <h3 className="font-head text-lg font-bold">{job.title}</h3>
              <p className="mt-1 text-muted">{job.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
