import React, { useRef, useEffect } from 'react'
import { gsap } from 'gsap'

export default function CtaSection() {
    const btnRef = useRef(null)

    useEffect(() => {
        // Magnetic button effect
        const btn = btnRef.current

        const handleMouseMove = (e) => {
            const rect = btn.getBoundingClientRect()
            const x = e.clientX - rect.left - rect.width / 2
            const y = e.clientY - rect.top - rect.height / 2

            gsap.to(btn, {
                x: x * 0.4,
                y: y * 0.4,
                duration: 0.8,
                ease: 'power3.out'
            })
        }

        const handleMouseLeave = () => {
            gsap.to(btn, {
                x: 0,
                y: 0,
                duration: 0.8,
                ease: 'elastic.out(1, 0.3)'
            })
        }

        // Add magnetic wrapper to trigger area
        const wrapper = btn.parentElement
        wrapper.addEventListener('mousemove', handleMouseMove)
        wrapper.addEventListener('mouseleave', handleMouseLeave)

        return () => {
            wrapper.removeEventListener('mousemove', handleMouseMove)
            wrapper.removeEventListener('mouseleave', handleMouseLeave)
        }
    }, [])

    return (
        <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', position: 'relative', zIndex: 1, backgroundColor: '#0f172a' }}>

            <div style={{ textAlign: 'center', marginBottom: '4rem', zIndex: 2 }}>
                <h2 style={{ fontSize: 'clamp(3rem, 7vw, 7rem)', lineHeight: 1.1, marginBottom: '2rem', color: '#fff', letterSpacing: '-0.02em', fontWeight: 800 }}>
                    SCEGLI L'AUTO <br /> GIUSTA, <span style={{ color: 'var(--color-accent)' }}>PARTI.</span>
                </h2>
                <p style={{ fontSize: '1.2rem', color: '#94a3b8', maxWidth: '600px', margin: '0 auto' }}>
                    Macchine vere, controllate, per persone che hanno bisogno di concretezza. Esplora subito il nostro parco auto disponibile.
                </p>
            </div>

            {/* Magnetic Area */}
            <div style={{ width: '300px', height: '300px', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 2, cursor: 'pointer' }}
                onClick={() => window.open('https://www.autoscout24.it/', '_blank')}
            >
                <button ref={btnRef} className="cta-button" style={{
                    width: '200px', height: '200px', borderRadius: '50%',
                    backgroundColor: '#fff', color: '#0f172a', /* White button, dark text */
                    fontSize: '1.2rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '2px',
                    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
                    position: 'relative', overflow: 'hidden',
                    display: 'flex', justifyContent: 'center', alignItems: 'center',
                    transition: 'transform 0.1s'
                }}>
                    PASSA AI FATTI
                </button>
            </div>

            <footer style={{ position: 'absolute', bottom: '2rem', width: '100%', textAlign: 'center', color: '#475569', fontSize: '0.9rem' }}>
                © {new Date().getFullYear()} Gammauto srl • Ariano Irpino (AV) • P.IVA 01234567890
            </footer>
        </section>
    )
}
