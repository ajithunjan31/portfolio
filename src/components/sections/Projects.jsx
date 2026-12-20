import { useState } from 'react'
import { projects } from '../../data/index.js'
import Reveal from '../ui/Reveal.jsx'
import Section from '../ui/Section.jsx'

function ProjectItem({ project, defaultOpen, index }) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <Reveal as="li" delay={index * 80} className="border-b border-line">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="group grid w-full cursor-pointer grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-1 py-6 text-left"
      >
        <h3 className="font-head text-2xl font-bold leading-tight tracking-tight transition-colors group-hover:text-accent md:text-3xl">
          {project.title}
        </h3>
        <span className="text-[0.95rem] text-muted">{project.year}</span>
        <span className="col-span-2 text-muted">{project.tagline}</span>
      </button>

      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <div className="grid max-w-2xl gap-4 pb-7">
            <p>{project.description}</p>
            <ul className="flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <li key={tech} className="rounded border border-line bg-surface px-3 py-0.5 text-sm">
                  {tech}
                </li>
              ))}
            </ul>
            <div className="flex gap-5">
              {project.links.map((link) => (
                <a key={link.label} href={link.href} className="font-medium text-accent hover:underline">
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <Section id="work" title="Selected projects">
      <ul className="border-t-[1.5px] border-ink">
        {projects.map((project, i) => (
          <ProjectItem key={project.title} project={project} index={i} defaultOpen={i === 0} />
        ))}
      </ul>
    </Section>
  )
}
