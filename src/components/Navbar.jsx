import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

// Navigation links definition
const NAV_LINKS = [
  { to: '/',        label: 'Home' },
  { to: '/seasons', label: 'Seasons' },
  { to: '/cast',    label: 'Cast' },
  { to: '/search',  label: 'Search' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-neutral-950/95 backdrop-blur border-b border-red-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          {/* Blood drop icon */}
          <svg width="28" height="34" viewBox="0 0 28 34" fill="none" className="animate-bloodPulse">
            <path d="M14 2 C14 2 2 16 2 22 C2 28.627 7.373 32 14 32 C20.627 32 26 28.627 26 22 C26 16 14 2 14 2Z"
              fill="#c21212" stroke="#7f1d1d" strokeWidth="1.5"/>
            <path d="M14 10 C14 10 7 19 7 23 C7 26.314 10.134 28 14 28"
              stroke="#ff6b6b" strokeWidth="1.2" strokeLinecap="round" opacity="0.5"/>
          </svg>
          <span className="font-display text-xl text-red-700 group-hover:text-red-500 transition-colors tracking-wider">
            DEXTER
            <span className="text-neutral-400 text-sm ml-1 tracking-normal font-body font-normal">WIKI</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `px-4 py-2 font-mono text-sm tracking-widest uppercase transition-colors rounded
                 ${isActive
                   ? 'text-red-500 bg-red-950/40'
                   : 'text-neutral-400 hover:text-red-400 hover:bg-neutral-800/50'}`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-neutral-400 hover:text-red-400 transition-colors p-2"
          aria-label="Toggle menu"
        >
          {menuOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-neutral-900 border-t border-red-900/30 animate-fadeIn">
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `block px-6 py-4 font-mono text-sm tracking-widest uppercase border-b border-neutral-800
                 ${isActive ? 'text-red-500 bg-red-950/20' : 'text-neutral-400'}`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}
