import type { IconType } from 'react-icons'
import { SiHtml5, SiCss3, SiJavascript, SiTypescript, SiReact, SiTailwindcss, SiNodedotjs, SiExpress, SiPython, SiOpenjdk, SiC, SiCplusplus, SiMongodb, SiGit, SiGithub, SiPostman, SiVite } from 'react-icons/si'
import { skills } from '../data/skills'

const icons: Record<string, [IconType, string]> = {
  HTML5: [SiHtml5, '#e34f26'], CSS3: [SiCss3, '#2b8fd9'], JavaScript: [SiJavascript, '#f7df1e'],
  TypeScript: [SiTypescript, '#3178c6'], 'React.js': [SiReact, '#61dafb'], 'Tailwind CSS': [SiTailwindcss, '#38bdf8'],
  'Node.js': [SiNodedotjs, '#5fa04e'], 'Express.js': [SiExpress, '#fff'], Python: [SiPython, '#5a9fd4'],
  Java: [SiOpenjdk, '#f89820'], C: [SiC, '#a8b9cc'], 'C++': [SiCplusplus, '#5c9bd5'], MongoDB: [SiMongodb, '#47a248'],
  Git: [SiGit, '#f05032'], GitHub: [SiGithub, '#fff'], Postman: [SiPostman, '#ff6c37'], Vite: [SiVite, '#a78bfa'],
}

export default function Skills() {
  return (
    <section id="skills" className="section bg-surface"><div className="wrap reveal">
      <h2 className="h2">What I work with.</h2>
      <p className="mt-3 text-muted">Technologies I use or have experience learning.</p>
      <div className="mt-10">{skills.map(s => (
        <div key={s.group} className="row grid gap-3 border-t border-line py-6 md:grid-cols-12">
          <h3 className="text-muted md:col-span-4">{s.group}</h3>
          <ul className="flex flex-wrap gap-x-7 gap-y-3 text-xl md:col-span-8">{s.items.map(name => {
            const [Icon, color] = icons[name] ?? []
            return (
              <li key={name} className="group flex items-center gap-2">
                {Icon && <Icon aria-hidden style={{ '--brand': color } as React.CSSProperties} className="text-muted transition-colors group-hover:text-(--brand)" />}
                {name}
              </li>
            )
          })}</ul>
        </div>))}
      </div>
    </div></section>
  )
}