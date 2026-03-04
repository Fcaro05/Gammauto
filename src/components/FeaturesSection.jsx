import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function FeaturesSection() {
    const containerRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            const masks = gsap.utils.toArray('.image-mask')
            masks.forEach((mask) => {
                gsap.fromTo(mask,
                    { clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0% 100%)' },
                    {
                        clipPath: 'polygon(0 0%, 100% 0%, 100% 100%, 0% 100%)',
                        duration: 1.5,
                        ease: 'expo.inOut',
                        scrollTrigger: {
                            trigger: mask,
                            start: 'top 80%',
                        }
                    }
                )
            })

            const texts = gsap.utils.toArray('.feature-text')
            texts.forEach((text) => {
                gsap.fromTo(text,
                    { y: 50, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 1,
                        delay: 0.5,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: text,
                            start: 'top 85%',
                        }
                    }
                )
            })
        }, containerRef)

        return () => ctx.revert()
    }, [])

    const features = [
        { title: 'CONTROLLI RIGOROSI', text: 'Ogni auto viene ispezionata da meccanici esperti. Nulla è lasciato al caso.', img: 'https://images.unsplash.com/photo-1486262715619-670810a049ec?w=1000&auto=format&fit=crop&q=80' },
        { title: 'PRONTE ALL\'USO', text: 'Sali a bordo e metti in moto. Veicoli revisionati, tagliandati e pronti per la strada.', img: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1000&auto=format&fit=crop&q=80' },
        { title: 'GARANZIA COMPLETA', text: 'Ti accompagniamo anche dopo l\'acquisto, con coperture solide e assistenza rapida.', img: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1000&auto=format&fit=crop&q=80' }
    ]

    return (
        <section ref={containerRef} style={{ padding: '10rem 5vw', display: 'flex', flexDirection: 'column', gap: '10rem', backgroundColor: 'var(--color-bg)', position: 'relative', zIndex: 1 }}>
            <div style={{ maxWidth: '800px', marginBottom: '5rem' }}>
                <h2 style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', color: 'var(--color-text)', marginBottom: '1rem', lineHeight: 1, letterSpacing: '-0.02em' }}>
                    QUALITÀ E <span style={{ color: 'var(--color-accent)' }}>SICUREZZA</span>
                </h2>
                <p style={{ fontSize: '1.2rem', lineHeight: 1.5, color: '#64748b' }}>
                    Selezioniamo solo vetture solide, sicure e affidabili. Perché la tua auto deve essere una certezza, ogni singolo giorno.
                </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8rem' }}>
                {features.map((item, index) => (
                    <div key={index} style={{ display: 'flex', flexDirection: index % 2 === 0 ? 'row' : 'row-reverse', alignItems: 'center', gap: '4rem', flexWrap: 'wrap' }}>

                        <div className="image-mask" style={{ flex: '1 1 400px', height: '600px', position: 'relative', overflow: 'hidden', clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0% 100%)' }}>
                            <img src={item.img} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.1)' }} className="parallax-img" />
                        </div>

                        <div className="feature-text" style={{ flex: '1 1 300px' }}>
                            <div style={{ fontSize: '4rem', color: '#e2e8f0', fontWeight: 800, fontFamily: 'var(--font-primary)', marginBottom: '-1.5rem', letterSpacing: '-0.05em' }}>0{index + 1}</div>
                            <h3 style={{ fontSize: '2.5rem', marginBottom: '1rem', lineHeight: 1.1, color: 'var(--color-text)' }}>{item.title}</h3>
                            <p style={{ color: '#64748b', lineHeight: 1.6, fontSize: '1.2rem' }}>{item.text}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
