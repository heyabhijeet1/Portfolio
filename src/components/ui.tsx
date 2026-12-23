import { Download, Github, Linkedin } from 'lucide-react'
import { external, resume, social } from '../data/socialLinks'
export const ResumeButton = () => resume.available
  ? <a className="btn" href={resume.href} download><Download size={16} />Download resume</a>
  : <button className="btn" disabled><Download size={16} />Resume coming soon</button>
export const Socials = () => (
  <div className="flex gap-2">
    <a className="btn" href={social.github} {...external} aria-label="GitHub profile"><Github size={18} /></a>
    <a className="btn" href={social.linkedin} {...external} aria-label="LinkedIn profile"><Linkedin size={18} /></a>
  </div>
)
