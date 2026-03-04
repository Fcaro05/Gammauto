import React from 'react'
import { Link } from 'react-router-dom'

export default function NavBar() {
    return (
        <nav className="navbar" style={{ position: 'fixed', top: 0, left: 0, width: '100%', zIndex: 100, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem 3rem', mixBlendMode: 'difference' }}>
            <div className="logo" style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, letterSpacing: '2px', color: '#fff' }}>
                <Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>GAMMAUTO</Link>
            </div>
            <div className="nav-links" style={{ display: 'flex', gap: '2rem', fontFamily: 'var(--font-primary)', fontSize: '0.9rem', color: '#fff', textTransform: 'uppercase', letterSpacing: '1px' }}>
                <Link to="/inventory" style={{ cursor: 'pointer', transition: 'color 0.3s', color: 'inherit', textDecoration: 'none' }} onMouseEnter={(e) => e.target.style.color = 'var(--color-accent)'} onMouseLeave={(e) => e.target.style.color = '#fff'}>Inventario</Link>
                <Link to="/about" style={{ cursor: 'pointer', transition: 'color 0.3s', color: 'inherit', textDecoration: 'none' }} onMouseEnter={(e) => e.target.style.color = 'var(--color-accent)'} onMouseLeave={(e) => e.target.style.color = '#fff'}>Filosofia</Link>
                <Link to="/contact" style={{ cursor: 'pointer', transition: 'color 0.3s', color: 'inherit', textDecoration: 'none' }} onMouseEnter={(e) => e.target.style.color = 'var(--color-accent)'} onMouseLeave={(e) => e.target.style.color = '#fff'}>Contatti</Link>
            </div>
        </nav>
    )
}
