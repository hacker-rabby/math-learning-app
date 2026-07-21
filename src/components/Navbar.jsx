import { useState } from 'react'
import { Link } from 'react-router-dom'
import  '../styles/Navbar.css'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const links = [
    { to: '/', label: '🏠 Home' },
    { to: '/learn', label: '🔢 Numbers' },
    { to: '/addition', label: '➕ Addition' },
    { to: '/subtraction', label: '➖ Subtraction' },
    { to: '/quiz', label: '🧩 Quiz' },
  ]

  return (
    <nav className="navbar">
      <div className="navbar-bar">
        <span className="navbar-brand">🐣 MathLand</span>

        <button
          className="navbar-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(o => !o)}
        >
          {open ? '✕' : '☰'}
        </button>
      </div>

      <div className={`navbar-links ${open ? 'navbar-links--open' : ''}`}>
        {links.map(link => (
          <Link
            key={link.to}
            to={link.to}
            className="navbar-link"
            onClick={() => setOpen(false)}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  )
}