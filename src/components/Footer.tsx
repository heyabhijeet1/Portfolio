import { Socials } from './ui'
export default function Footer() {
  return (
    <footer className="border-t border-line py-10"><div className="wrap flex flex-wrap items-center justify-between gap-6">
      <div><p className="font-medium">Abhijeet Vishwakarma</p><p className="text-sm text-muted">Designed & built with curiosity.</p><p className="text-sm text-muted">© {new Date().getFullYear()}</p></div>
      <Socials />
    </div></footer>
  )
}
