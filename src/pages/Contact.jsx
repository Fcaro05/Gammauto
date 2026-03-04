import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function Contact() {
    const containerRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo('.contact-item',
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power2.out' }
            )
        }, containerRef)
        return () => ctx.revert()
    }, [])

    return (
        <div ref={containerRef} style={{ paddingTop: '150px', paddingBottom: '100px', minHeight: '100vh', width: '100vw', paddingLeft: '5vw', paddingRight: '5vw', display: 'flex', flexDirection: 'column', gap: '4rem' }}>

            <div className="contact-item" style={{ maxWidth: '800px' }}>
                <h1 style={{ fontSize: 'clamp(3rem, 8vw, 5rem)', lineHeight: 1, color: 'var(--color-text)', letterSpacing: '-0.03em' }}>
                    PARLIAMO DI <span style={{ color: 'var(--color-accent)' }}>FATTI.</span>
                </h1>
                <p style={{ fontSize: '1.2rem', color: '#64748b', marginTop: '1rem' }}>
                    Passa a trovarci o chiamaci. Niente venditori insistenti, solo consulenti onesti pronti ad aiutarti a trovare l'auto giusta.
                </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', marginTop: '2rem' }}>

                <div className="contact-item glass-panel" style={{ flex: '1 1 300px', padding: '3rem', borderRadius: '12px' }}>
                    <h3 style={{ fontSize: '1.5rem', color: 'var(--color-accent)', marginBottom: '1rem' }}>Vieni a trovarci</h3>
                    <p style={{ fontSize: '1.2rem', color: 'var(--color-text)', lineHeight: 1.6 }}>Gammauto srl</p>
                    <p style={{ fontSize: '1.1rem', color: '#475569', lineHeight: 1.6 }}>Via Flumeri, 42<br />83031 Ariano Irpino (AV)<br />Italia</p>
                </div>

                <div className="contact-item glass-panel" style={{ flex: '1 1 300px', padding: '3rem', borderRadius: '12px' }}>
                    <h3 style={{ fontSize: '1.5rem', color: 'var(--color-accent)', marginBottom: '1rem' }}>Contattaci</h3>
                    <p style={{ fontSize: '1.2rem', color: 'var(--color-text)', lineHeight: 1.6, marginBottom: '0.5rem' }}>+39 0827 123456</p>
                    <p style={{ fontSize: '1.1rem', color: '#475569', lineHeight: 1.6 }}>info@gammauto.it</p>
                    <p style={{ fontSize: '1.1rem', color: '#475569', lineHeight: 1.6, marginTop: '1rem' }}>Lunedì - Sabato<br />09:00 - 13:00 / 15:30 - 19:30</p>
                </div>

            </div>

        </div>
    )
}
