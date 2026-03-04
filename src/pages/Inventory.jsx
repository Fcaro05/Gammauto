import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function Inventory() {
    const containerRef = useRef(null)

    const cars = [
        { title: 'Volkswagen Golf 8', price: '€ 22.500', miles: '45.000 km', year: '2021', img: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=800&auto=format&fit=crop&q=80' },
        { title: 'Audi A3 Sportback', price: '€ 28.900', miles: '32.000 km', year: '2022', img: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0b34?w=800&auto=format&fit=crop&q=80' },
        { title: 'BMW Serie 1', price: '€ 26.000', miles: '50.000 km', year: '2020', img: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&auto=format&fit=crop&q=80' },
        { title: 'Peugeot 3008', price: '€ 24.500', miles: '60.000 km', year: '2021', img: 'https://images.unsplash.com/photo-1542282088-fe8426682b8f?w=800&auto=format&fit=crop&q=80' },
        { title: 'Jeep Compass', price: '€ 23.900', miles: '40.000 km', year: '2021', img: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&auto=format&fit=crop&q=80' },
        { title: 'Ford Puma', price: '€ 19.500', miles: '25.000 km', year: '2023', img: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&auto=format&fit=crop&q=80' },
    ]

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo('.car-card',
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power2.out' }
            )
        }, containerRef)
        return () => ctx.revert()
    }, [])

    return (
        <div ref={containerRef} style={{ paddingTop: '120px', paddingBottom: '100px', minHeight: '100vh', width: '100vw', paddingLeft: '5vw', paddingRight: '5vw' }}>

            <div style={{ marginBottom: '4rem' }}>
                <h1 style={{ fontSize: '3rem', color: 'var(--color-text)', letterSpacing: '-0.02em', marginBottom: '1rem' }}>INVENTARIO <span style={{ color: 'var(--color-accent)' }}>IN EVIDENZA</span></h1>
                <p style={{ fontSize: '1.2rem', color: '#64748b', maxWidth: '600px' }}>
                    Una selezione rappresentativa delle nostre vetture. Il nostro stock vanta oltre 50 modelli garantiti, aggiornati quotidianamente.
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
                {cars.map((car, idx) => (
                    <div key={idx} className="car-card glass-panel" style={{ borderRadius: '12px', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                        <div style={{ height: '220px', overflow: 'hidden', backgroundColor: '#e2e8f0' }}>
                            <img src={car.img} alt={car.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                        <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}>
                            <div>
                                <h3 style={{ fontSize: '1.3rem', color: 'var(--color-text)', marginBottom: '0.2rem' }}>{car.title}</h3>
                                <div style={{ display: 'flex', gap: '1rem', fontSize: '0.9rem', color: '#64748b' }}>
                                    <span>{car.year}</span> • <span>{car.miles}</span>
                                </div>
                            </div>
                            <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-accent)', marginTop: 'auto' }}>
                                {car.price}
                            </div>
                            <button
                                onClick={() => window.open('https://www.autoscout24.it/', '_blank')}
                                style={{
                                    width: '100%', padding: '0.8rem', backgroundColor: '#0f172a', color: '#fff', borderRadius: '6px', fontWeight: 600, marginTop: '1rem', transition: 'background 0.2s'
                                }} onMouseEnter={(e) => e.target.style.backgroundColor = 'var(--color-accent)'} onMouseLeave={(e) => e.target.style.backgroundColor = '#0f172a'}>
                                DETTAGLI SU AUTOSCOUT
                            </button>
                        </div>
                    </div>
                ))}
            </div>

        </div>
    )
}
