import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

export default function Scene3D() {
    const groupRef = useRef(null)
    const autoRef = useRef(null) // Generic placeholder for the car (a sleek geometric composition)

    useFrame((state) => {
        // Parallax effect based on mouse movement
        const t = state.clock.getElapsedTime()
        const mouseX = (state.mouse.x * window.innerWidth) / 2
        const mouseY = (state.mouse.y * window.innerHeight) / 2

        // Rotate the group slowly
        if (groupRef.current) {
            groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, state.mouse.x * 0.5, 0.05)
            groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -state.mouse.y * 0.2, 0.05)
        }

        // Gentle floating for the abstract car form
        if (autoRef.current) {
            autoRef.current.position.y = Math.sin(t * 1.5) * 0.2
        }
    })

    return (
        <group ref={groupRef}>
            {/* Solid, precise geometric shape representing reliability and structure */}
            <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
                <mesh ref={autoRef} position={[0, -0.2, 0]} rotation={[0, Math.PI / 4, 0]}>
                    <icosahedronGeometry args={[1.5, 0]} />
                    <meshStandardMaterial
                        color="#2563eb" /* Trustworthy Blue */
                        envMapIntensity={1}
                        metalness={0.7}
                        roughness={0.2}
                        flatShading={true}
                    />
                </mesh>

                {/* Wireframe shell for a technical, precise feel */}
                <mesh position={[0, -0.2, 0]} rotation={[0, Math.PI / 4, 0]} scale={1.05}>
                    <icosahedronGeometry args={[1.5, 0]} />
                    <meshBasicMaterial color="#0f172a" wireframe={true} transparent opacity={0.1} />
                </mesh>
            </Float>

            {/* Subtle background elements for depth, no flashy sparkles */}
            <Sparkles count={50} scale={10} size={1} speed={0.4} opacity={0.2} color="#94a3b8" />
        </group>
    )
}
