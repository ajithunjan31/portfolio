import { profile } from '../../data/index.js'
import Button from '../ui/Button.jsx'
import Reveal from '../ui/Reveal.jsx'
import Section from '../ui/Section.jsx'

export default function Contact() {
  return (
    <Section id="contact" title="Let’s work together" last>
      <Reveal>
        <p className="mb-6 max-w-lg text-muted">
          I’m looking for a team that values careful engineering. The quickest way to reach me is email, and I reply within a day.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button variant="primary" href={`mailto:${profile.email}`}>{profile.email}</Button>
          <Button href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</Button>
          <Button href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</Button>
        </div>
      </Reveal>
    </Section>
  )
}
