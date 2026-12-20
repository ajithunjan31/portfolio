import { profile } from '../../data/index.js'
import Button from '../ui/Button.jsx'
import Reveal from '../ui/Reveal.jsx'

export default function Hero() {
  return (
    <div className="border-b border-line pb-14 pt-36 md:pt-40">
      <Reveal>
        <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-mint px-4 py-2 text-[0.95rem]">
          <span className="h-2.5 w-2.5 animate-pulse-soft rounded-full bg-emerald-600 motion-reduce:animate-none" aria-hidden="true" />
          {profile.status}
        </div>
      </Reveal>
      <Reveal delay={100}>
        <h1 className="mb-7 max-w-[14ch] font-head text-[clamp(2.8rem,9vw,6.5rem)] font-extrabold leading-[0.95] tracking-tighter">
          {profile.headline}
        </h1>
      </Reveal>
      <Reveal delay={200}>
        <p className="mb-8 max-w-xl text-xl text-muted">{profile.intro}</p>
      </Reveal>
      <Reveal delay={300} className="flex flex-wrap gap-3">
        <Button variant="primary" href="#work">See my projects</Button>
        <Button href={`mailto:${profile.email}`}>Email me</Button>
      </Reveal>
    </div>
  )
}
