import { useState } from 'react'
import { motion, MotionConfig, type Variants } from 'motion/react'
import { ArrowUpRight, Github } from 'lucide-react'
import { projects, type Project } from '../data/projects'
import { external } from '../data/socialLinks'

const group: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } }
const item: Variants = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } }

function ProjectCard({ p }: { p: Project }) {
  const [loaded, setLoaded] = useState(false)
  return (
    <article data-spot className="card rounded-lg border border-line p-6 md:p-10">
      <motion.div variants={group} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
        {p.image && (
          <motion.figure variants={item} className={loaded ? 'mb-8 aspect-[16/10] overflow-hidden rounded-md border border-line' : 'hidden'}>
            <img src={p.image} alt={`${p.name} screenshot`} onLoad={() => setLoaded(true)} className="shot size-full object-cover object-top" />
          </motion.figure>
        )}
        <div className="grid gap-8 md:grid-cols-12">
          <motion.div variants={item} className="md:col-span-7">
            <p className="font-mono text-xs text-accent">{p.kind}</p>
            <h3 className="title mt-3 text-4xl font-medium tracking-tight">{p.name}</h3>
            <p className="mt-4 max-w-md text-lg text-muted">{p.summary}</p>
            <ul className="mt-6 flex flex-wrap gap-2 font-mono text-xs">
              {p.stack.map(t => <li key={t} className="rounded border border-line px-2 py-1">{t}</li>)}
            </ul>
          </motion.div>
          <motion.ul variants={item} className="md:col-span-5">
            {p.features.map(f => <li key={f} className="feature border-t border-line py-3">{f}</li>)}
          </motion.ul>
        </div>
        <motion.div variants={item} className="mt-8 flex flex-wrap gap-2">
          <a className="btn btn-primary" href={p.live} {...external}>Live demo<ArrowUpRight size={16} /></a>
          <a className="btn" href={p.code} {...external}><Github size={16} />GitHub</a>
        </motion.div>
      </motion.div>
    </article>
  )
}

export default function Projects() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="projects" className="section"><div className="wrap">
        <h2 className="h2 mb-12">Selected projects.</h2>
        <div className="space-y-8">{projects.map(p => <ProjectCard key={p.name} p={p} />)}</div>
      </div></section>
    </MotionConfig>
  )
}