import React, { useRef, useLayoutEffect } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import { useGLTF, Environment, Float } from '@react-three/drei';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ThreeBackground() {
    const { scene: modelScene } = useGLTF('/models/base_basic_pbr.glb');
    const modelRef = useRef();
    const { camera, scene } = useThree();

    useLayoutEffect(() => {
        // Initial Camera Position
        camera.position.set(0, 0, 15);

        // Scroll Animations
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: "body",
                start: "top top",
                end: "bottom bottom",
                scrub: 1,
            },
        });

        // Move Camera
        tl.to(camera.position, {
            z: 8,
            y: -5,
            ease: "none",
        }, 0);

        // Rotate Model/Scene
        tl.to(scene.rotation, {
            y: Math.PI * 2,
            ease: "none",
        }, 0);

        return () => {
            // Cleanup if necessary
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, [camera, scene]);

    // Constant rotation for "life"
    useFrame((state, delta) => {
        if (modelRef.current) {
            modelRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
            modelRef.current.rotation.z = Math.cos(state.clock.elapsedTime * 0.2) * 0.1;
        }
    });

    return (
        <>
            <ambientLight intensity={1.5} />
            <directionalLight position={[5, 10, 5]} intensity={2} color="#F5F1E8" castShadow />
            <pointLight position={[10, 10, 10]} intensity={1.5} color="#B8860B" />

            <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
                <primitive
                    ref={modelRef}
                    object={modelScene}
                    scale={1.5}
                />
            </Float>
        </>
    );
}
