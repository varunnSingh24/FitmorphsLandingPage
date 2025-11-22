"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function InteractiveBackground() {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { damping: 25, stiffness: 70 };
    const springX = useSpring(mouseX, springConfig);
    const springY = useSpring(mouseY, springConfig);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, [mouseX, mouseY]);

    return (
        <div className="fixed inset-0 z-0 overflow-hidden bg-gradient-to-br from-white via-[#f0fdfa] to-[#e0f2fe]">
            {/* Floating Organic Shapes */}
            <motion.div
                className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-fitGreen/10 blur-[80px]"
                animate={{
                    x: [0, 50, 0],
                    y: [0, 30, 0],
                    scale: [1, 1.1, 1],
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                style={{ x: useSpring(mouseX, { stiffness: 10, damping: 30 }) }}
            />

            <motion.div
                className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-fitTeal/10 blur-[100px]"
                animate={{
                    x: [0, -40, 0],
                    y: [0, -60, 0],
                    scale: [1, 1.2, 1],
                }}
                transition={{
                    duration: 25,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                style={{ x: useSpring(mouseX, { stiffness: 15, damping: 40 }) }}
            />

            {/* Interactive Particles */}
            <div className="absolute inset-0 opacity-30">
                {[...Array(20)].map((_, i) => (
                    <FloatingParticle key={i} mouseX={springX} mouseY={springY} />
                ))}
            </div>

            {/* Grid Pattern Overlay */}
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: 'radial-gradient(#00A67E 1px, transparent 1px)',
                    backgroundSize: '40px 40px'
                }}
            />
        </div>
    );
}

function FloatingParticle({ mouseX, mouseY }: { mouseX: any; mouseY: any }) {
    const [initialState, setInitialState] = useState<{ x: number; y: number; size: number; duration: number } | null>(null);

    useEffect(() => {
        setInitialState({
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 20 + 5,
            duration: Math.random() * 10 + 10,
        });
    }, []);

    if (!initialState) return null;

    return (
        <motion.div
            className="absolute rounded-full bg-fitGreen/20"
            style={{
                left: `${initialState.x}%`,
                top: `${initialState.y}%`,
                width: initialState.size,
                height: initialState.size,
            }}
            animate={{
                y: [0, -100, 0],
                opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
                duration: initialState.duration,
                repeat: Infinity,
                ease: "linear",
            }}
        />
    );
}
