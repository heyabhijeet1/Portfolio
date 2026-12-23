import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { useInteractions } from './useInteractions'
export default function App() {
  useInteractions()
  return (<><div className="progress fixed inset-x-0 top-0 z-30 h-0.5 origin-left bg-accent" aria-hidden /><Navbar /><main><Hero /><About /><Projects /><Skills /><Contact /></main><Footer /></>)
}
