import { useEffect } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { units } from './units'
import { Home } from './pages/Home'
import { UnitPage } from './pages/UnitPage'
import { BigPicture } from './pages/BigPicture'
import { ThemeToggle } from './components/ThemeToggle'

export function App() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="app">
      <header className="topbar">
        <Link to="/" className="brand">
          <span className="logo" aria-hidden>
            ▣
          </span>
          EECS 2021 <span className="muted">Study</span>
        </Link>
        <nav className="unit-nav" aria-label="Units">
          <NavLink to="/big-picture">Map</NavLink>
          {units.map((u) => (
            <NavLink key={u.slug} to={`/unit/${u.slug}`} title={u.title}>
              {u.num}
            </NavLink>
          ))}
        </nav>
        <ThemeToggle />
      </header>
      <main className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/big-picture" element={<BigPicture />} />
          <Route path="/unit/:slug" element={<UnitPage />} />
          <Route path="/unit/:slug/:tab" element={<UnitPage />} />
          <Route path="*" element={<p>Page not found. <Link to="/">Go home</Link>.</p>} />
        </Routes>
      </main>
      <footer className="footer">
        Unofficial study aid for EECS 2021 Computer Organization. Not affiliated with York University or the instructor; it may contain
        mistakes, and the official course material wins where they disagree.
      </footer>
    </div>
  )
}
