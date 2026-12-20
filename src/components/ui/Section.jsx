import Reveal from './Reveal.jsx'

export default function Section({ id, title, last = false, children }) {
  return (
    <section id={id} className={`scroll-mt-20 py-14 ${last ? '' : 'border-b border-line'}`}>
      <Reveal as="h2" className="mb-8 font-head text-3xl font-bold tracking-tight">
        {title}
      </Reveal>
      {children}
    </section>
  )
}
