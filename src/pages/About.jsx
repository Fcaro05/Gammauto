import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function About() {
    const containerRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo('.about-heading', { y: 100, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out' })
            gsap.fromTo('.about-image', { clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0% 100%)' }, { clipPath: 'polygon(0 0%, 100% 0%, 100% 100%, 0% 100%)', duration: 1.5, delay: 0.2, ease: 'expo.inOut' })
            gsap.fromTo('.about-text', { opacity: 0, x: 50 }, { opacity: 1, x: 0, duration: 1, delay: 0.8, ease: 'power2.out' })
        }, containerRef)
        return () => ctx.revert()
    }, [])

    return (
        <div ref={containerRef} style={{ paddingTop: '150px', paddingBottom: '100px', minHeight: '100vh', width: '100vw', paddingLeft: '5vw', paddingRight: '5vw', display: 'flex', flexDirection: 'column', gap: '4rem' }}>

            <h1 className="about-heading" style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', lineHeight: 1, color: 'var(--color-text)', letterSpacing: '-0.03em', maxWidth: '1000px' }}>
                NON VENDIAMO SOGNI, <span style={{ color: 'var(--color-accent)' }}>GARANTIAMO LA REALTÀ.</span>
            </h1>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', alignItems: 'center', marginTop: '2rem' }}>

                <div className="about-image" style={{ flex: '1 1 500px', height: '600px', backgroundColor: '#e2e8f0', overflow: 'hidden' }}>
                    <img src="https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=1000&auto=format&fit=crop&q=80" alt="Meccanico al lavoro su auto" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>

                <div className="about-text" style={{ flex: '1 1 400px', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <h2 style={{ fontSize: '2rem', color: 'var(--color-text)' }}>La Nostra Filosofia</h2>
                    <p style={{ fontSize: '1.2rem', lineHeight: 1.6, color: '#475569' }}>
                        Gammauto srl nasce con un obbiettivo chiaro: eliminare l'incertezza dall'acquisto di un'auto usata.
                        Ad Ariano Irpino abbiamo costruito una reputazione basata sui fatti.
                    </p>
                    <p style={{ fontSize: '1.2rem', lineHeight: 1.6, color: '#475569' }}>
                        Ogni vettura che entra nel nostro parco auto viene sottoposta a un esame chirurgico.
                        Motore, elettronica, telaio, carrozzeria: se non supera i nostri standard, non arriva ai nostri clienti.
                        Le auto sono fatte per essere guidate ogni giorno con sicurezza totale, e questa è la promessa che mantenamo dal primo istante.
                    </p>
                    <div style={{ padding: '2rem', backgroundColor: 'var(--color-surface)', borderLeft: '4px solid var(--color-accent)', marginTop: '1rem' }}>
                        <p style={{ fontWeight: 600, color: 'var(--color-text)', fontSize: '1.1rem' }}>"Una vettura affidabile è la base della libertà quotidiana. È questo che consegniamo."</p>
                    </div>
                </div>

            </div>

        </div>
    )
}
