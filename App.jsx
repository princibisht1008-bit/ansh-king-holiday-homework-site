import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Hindi from './pages/Hindi.jsx'
import Maths from './pages/Maths.jsx'
import Science from './pages/Science.jsx'
import About from './pages/About.jsx'

const pages = { home: Home, subjects: Home, about: About, hindi: Hindi, maths: Maths, science: Science }

// The page name lives in the URL (#hindi), so refresh and the Back button work.
function readPage() {
  const name = window.location.hash.slice(1)
  return Object.hasOwn(pages, name) ? name : 'home'
}

function readTheme() {
  try {
    const saved = localStorage.getItem('theme')
    if (saved) return saved
  } catch { /* storage blocked: use the system setting */ }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export default function App() {
  const [theme, setTheme] = useState(readTheme)
  const [page, setPage] = useState(readPage)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('theme', theme) } catch { /* not saved */ }
  }, [theme])

  useEffect(() => {
    if (page === 'subjects') document.getElementById('subjects').scrollIntoView()
    else window.scrollTo(0, 0)
  }, [page])

  useEffect(() => {
    const onChange = () => {
      setPage(readPage())
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  const Page = pages[page]

  return (
    <>
      <Navbar current={page} theme={theme} onTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
      <main key={page === 'subjects' ? 'home' : page}>
        {!['home', 'subjects'].includes(page) && <a className="back" href="#home">Back to home</a>}
        <Page />
      </main>
      <Footer />
    </>
  )
}
