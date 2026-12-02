import Reveal from '@/components/Reveal'
import { workflow } from '@/content/site'

export default function Process() {
  return (
    <section id="process" className="section on-dark relative isolate overflow-hidden bg-harbor-950">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute -left-40 top-0 h-[28rem] w-[28rem] rounded-full bg-copper-500/[0.08] blur-[130px]" />
        <div className="bg-grain absolute inset-0 opacity-[0.03] mix-blend-overlay" />
      </div>

      <div className="container-page">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">{workflow.eyebrow}</p>
          <h2 className="mt-6 font-serif text-display-sm text-paper">{workflow.title}</h2>
        </Reveal>

        <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-paper/10 bg-paper/10 sm:grid-cols-2 lg:grid-cols-4">
          {workflow.steps.map((step, index) => (
            <Reveal as="li" key={step.title} delay={index * 100} className="bg-harbor-950">
              <div className="h-full bg-harbor-900/40 p-8">
                <span className="font-serif text-5xl leading-none text-copper-500/35">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-7 font-serif text-xl text-paper">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-paper/55">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
