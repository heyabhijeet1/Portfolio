const facts = [['Location', 'India'], ['Focus', 'Full Stack Development'], ['Currently learning', 'Backend Development and AI Engineering']]
export default function About() {
  return (
    <section id="about" className="section"><div className="wrap reveal grid gap-10 md:grid-cols-12">
      <h2 className="h2 md:col-span-4">A little about me.</h2>
      <div className="md:col-span-8">
        <p className="text-2xl leading-snug">I learn best by building. A real project asks questions that a tutorial never does.</p>
        <div className="mt-6 max-w-xl space-y-4 text-muted">
          <p>I enjoy taking an idea, breaking down the problem and turning it into something people can actually use. Frontend is where I like to shape the experience; full-stack and backend work is how I make it hold up.</p>
          <p>I'm currently pursuing an MCA and working towards becoming a strong software developer, with a growing interest in AI-powered applications.</p>
        </div>
        <dl className="mt-10">{facts.map(([k, v]) => <div key={k} className="grid gap-1 border-t border-line py-4 sm:grid-cols-3"><dt className="text-muted">{k}</dt><dd className="sm:col-span-2">{v}</dd></div>)}</dl>
      </div>
    </div></section>
  )
}
