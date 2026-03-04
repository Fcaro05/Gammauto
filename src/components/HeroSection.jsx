import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function HeroSection() {
    const containerRef = useRef(null)
    const title1Ref = useRef(null)
    const title2Ref = useRef(null)
    const subtitleRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: 'power4.out', duration: 1.5 } })

            tl.fromTo(title1Ref.current, { y: 150, opacity: 0 }, { y: 0, opacity: 1, delay: 0.2 })
                .fromTo(title2Ref.current, { y: 150, opacity: 0 }, { y: 0, opacity: 1 }, '-=1.2')
                .fromTo(subtitleRef.current, { opacity: 0, x: -50 }, { opacity: 1, x: 0, duration: 1 }, '-=1')
        }, containerRef)

        return () => ctx.revert()
    }, [])

    return (
        <section ref={containerRef} style={{ height: '100vh', width: '100vw', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 5vw', position: 'relative', overflow: 'hidden' }}>

            <div style={{ position: 'relative', zIndex: 10 }}>
                <div style={{ overflow: 'hidden' }}>
                    <h1 ref={title1Ref} style={{ fontSize: 'clamp(4rem, 12vw, 15rem)', lineHeight: '0.85', margin: 0, color: 'var(--color-accent)', letterSpacing: '-0.05em' }}>
                        AUTO
                    </h1>
                </div>
                <div style={{ overflow: 'hidden', marginLeft: '5vw' }}>
                    <h1 ref={title2Ref} style={{ fontSize: 'clamp(4rem, 12vw, 15rem)', lineHeight: '0.85', margin: 0, color: 'var(--color-text)', letterSpacing: '-0.05em' }}>
                        AFFIDABILI
                    </h1>
                </div>
                <p ref={subtitleRef} style={{ marginTop: '2rem', marginLeft: '7vw', fontSize: '1.2rem', maxWidth: '400px', lineHeight: '1.6', color: '#475569', fontWeight: 500 }}>
                    Gammauto srl. Veicoli usati rigorosamente selezionati e garantiti, pronti per portarti ovunque ogni giorno, senza imprevisti.
                </p>
            </div>

            <div style={{ position: 'absolute', bottom: '5%', right: '5%', display: 'flex', alignItems: 'center', gap: '1rem', zIndex: 10 }}>
                <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '2px', color: '#64748b', fontWeight: 600 }}>Scorri l'inventario</span>
                <div style={{ width: '2px', height: '60px', background: '#cbd5e1', overflow: 'hidden', position: 'relative' }}>
                    <div className="scroll-indicator" style={{ width: '100%', height: '100%', background: 'var(--color-accent)' }} />
                </div>
            </div>
            {/* 
      We'll put global CSS animation for the indicator in index.css
*/}
        </section>
    )
}
