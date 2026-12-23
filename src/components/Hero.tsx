import { ResumeButton, Socials } from './ui'
import Typing from './Typing'
export default function Hero() {
  return (
    <section id="home" data-spot className="relative flex min-h-[calc(100svh-4rem)] items-center py-16">
      <div className="grid-bg absolute inset-0" aria-hidden />
      <div className="spot-grid absolute inset-0" aria-hidden />
      <div className="wrap relative w-full">
        <p className="mb-8 flex items-center gap-2 text-sm text-muted"><span className="size-2 rounded-full bg-accent motion-safe:animate-pulse" />Open to Opportunities</p>
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_15rem]">
        <h1 className="max-w-4xl text-[clamp(2.5rem,7.5vw,4.75rem)] font-medium leading-[1.02] tracking-[-.045em]">
          <span className="line block">Hi, I'm Abhijeet.</span><span className="block text-muted"><Typing text="I build digital experiences that solve real problems." /></span>
        </h1>
        <aside className="border-l-2 border-accent pl-5" aria-label="Currently">
          <p className="font-medium">Currently</p>
          <dl className="mt-3 space-y-3 text-sm"><div><dt className="text-muted">Studying</dt><dd>MCA</dd></div><div><dt className="text-muted">Learning</dt><dd>Backend development and AI engineering</dd></div></dl>
        </aside>
        </div>
        <div className="mt-12 grid gap-8 border-t border-line pt-8 md:grid-cols-2">
          <p className="max-w-md text-lg text-muted">I'm a developer passionate about building modern web applications, exploring new technologies, and turning ideas into meaningful products.</p>
          <div className="flex flex-wrap content-start gap-2 md:justify-end"><a className="btn btn-primary" href="#projects">View my work</a><ResumeButton /><Socials /></div>
        </div>
      </div>
    </section>
  )
}
