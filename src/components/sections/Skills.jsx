import { skills } from '../../data/index.js'
import Reveal from '../ui/Reveal.jsx'
import Section from '../ui/Section.jsx'

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((skill, i) => (
          <Reveal key={skill.group} delay={i * 80}>
            <h3 className="mb-2 border-b-[1.5px] border-ink pb-2 font-head text-lg font-bold">{skill.group}</h3>
            <ul>
              {skill.items.map((item) => (
                <li key={item} className="py-1 text-muted">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
