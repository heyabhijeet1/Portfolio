import type { FormEvent } from 'react'
import { Mail } from 'lucide-react'
import { social } from '../data/socialLinks'
import { Socials } from './ui'
export default function Contact() {
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const body = `${d.get('message')}\n\nFrom: ${d.get('name')}`
    window.location.href = `mailto:${social.email}?subject=${encodeURIComponent('Portfolio enquiry')}&body=${encodeURIComponent(body)}`
  }
  return (
    <section id="contact" className="section"><div className="wrap reveal grid gap-14 md:grid-cols-2">
      <div>
        <h2 className="h2">Let's build something together.</h2>
        <p className="mt-5 max-w-md text-muted">I'm always interested in connecting with developers, recruiters, and people building interesting things. If you have an opportunity or an interesting idea, feel free to reach out.</p>
        <div className="mt-8 flex flex-wrap gap-2"><a className="btn btn-primary" href={`mailto:${social.email}`}><Mail size={16} />Email me</a><Socials /></div>
        <p className="mt-4 break-all font-mono text-sm text-muted">{social.email}</p>
      </div>
      <form onSubmit={submit} className="space-y-5">
        <label className="block text-sm text-muted">Your name<input className="field text-base text-ink" name="name" autoComplete="name" required /></label>
        <label className="block text-sm text-muted">Message<textarea className="field text-base text-ink" name="message" rows={4} required /></label>
        <button className="btn" type="submit">Open in email app</button>
        <p className="text-sm text-muted">This opens a draft in your email app. Nothing is sent until you send it there.</p>
      </form>
    </div></section>
  )
}
