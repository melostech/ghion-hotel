"use client";

import { useEffect, useState, useRef } from "react";
import Link from 'next/link';
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Button } from "./ui/button";

const IMAGES = ['/ghion1.jpg', '/ghion2.jpg', '/ghion3.jpg'];

export default function Hero() {
    const [currentImg, setCurrentImg] = useState(0);

    const spanRef = useRef<HTMLSpanElement>(null);
    const h1Ref = useRef<HTMLHeadingElement>(null);
    const pRef = useRef<HTMLParagraphElement>(null);
    const btnRef = useRef<HTMLDivElement>(null);

    // Background slider logic
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentImg((prev) => (prev + 1) % IMAGES.length);
        }, 5000); // 5 seconds per slide
        return () => clearInterval(timer);
    }, []);

    // GSAP Animations
    useGSAP(() => {
        const tl = gsap.timeline();

        // 1st item: Welcome to Ethiopian Hospitality
        tl.from(spanRef.current, {
            y: 30,
            opacity: 0,
            duration: 1,
            ease: "power2.out",
            delay: 0.5
        });

        // 2nd item: Where Tradition Meets Luxury (Staggered elegant drop-in)
        tl.from(".hero-word", {
            y: 40,
            opacity: 0,
            rotateX: -60,
            transformOrigin: "50% 50% -50",
            stagger: 0.15,
            duration: 1.5,
            ease: "power3.out",
        }, "-=0.2");

        // 3rd item: Experience the unparalleled elegance...
        tl.from(pRef.current, {
            y: 30,
            opacity: 0,
            duration: 1.2,
            ease: "power2.out",
        }, "-=0.8");

        // 4th item: Button (Pop in)
        tl.from(btnRef.current, {
            scale: 0.9,
            opacity: 0,
            duration: 1,
            ease: "back.out(1.5)",
        }, "-=0.6");

        // Continuous elegant floating for the entire header block
        gsap.to(".hero-word", {
            y: -8,
            duration: 2,
            repeat: -1,
            yoyo: true,
            stagger: 0.2,
            ease: "sine.inOut",
            delay: 1.5 // Start after drop-in
        });

        // Attractive continuous shimmer effect on the gold words via shadow cycling
        const glints = document.querySelectorAll('.gold-word');
        if (glints) {
            gsap.to(glints, {
                textShadow: "0px 0px 25px rgba(212, 175, 55, 0.9), 0px 0px 5px rgba(255, 255, 255, 0.4)",
                duration: 2,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                stagger: 0.5
            });
        }

    });

    return (
        <div className="relative min-h-screen flex items-center justify-center w-full bg-black overflow-hidden">
            {/* Dynamic Background Slider */}
            {IMAGES.map((src, index) => (
                <div
                    key={src}
                    className={`absolute -inset-4 z-0 transition-opacity duration-[1500ms] ease-in-out ${index === currentImg ? "opacity-100" : "opacity-0"
                        }`}
                >
                    <div
                        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[7000ms] ease-linear"
                        style={{
                            backgroundImage: `url('${src}')`,
                            transform: index === currentImg ? 'scale(1.05)' : 'scale(1.15)',
                            height: '110%'
                        }}
                    />
                </div>
            ))}

            {/* Universal Dark Gradient Overlay (Placed Outside the Loop to Fix Flashing) */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/90 pointer-events-none z-0 mix-blend-multiply"></div>

            {/* Content */}
            <div className="relative z-10 text-center px-4 mt-20 max-w-5xl mx-auto flex flex-col items-center">
                <span
                    ref={spanRef}
                    className="mb-8 uppercase tracking-[0.4em] text-xs text-gold font-semibold drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
                >
                    Welcome to Ethiopian Hospitality
                </span>

                <h1
                    ref={h1Ref}
                    className="text-4xl md:text-5xl lg:text-7xl font-bold text-white font-playfair mb-10 leading-tight drop-shadow-[0_5px_15px_rgba(0,0,0,0.9)] flex flex-col items-center gap-2"
                    style={{ perspective: "1000px" }}
                >
                    <div className="flex gap-4">
                        <span className="hero-word inline-block">Where</span>
                        <span className="hero-word inline-block text-gold gold-word italic">Tradition</span>
                    </div>
                    <div className="flex gap-4">
                        <span className="hero-word inline-block">Meets</span>
                        <span className="hero-word inline-block text-gold gold-word italic">Luxury</span>
                    </div>
                </h1>

                <p
                    ref={pRef}
                    className="text-sm md:text-base lg:text-lg text-gray-200 mb-12 max-w-2xl font-light drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] leading-relaxed"
                >
                    Experience the unparalleled elegance of Ghion Hotel, an oasis of serenity located in the heart of Addis Ababa since 1951.
                </p>

                <div ref={btnRef}>
                    <Link href="#about-us">
                        <Button variant="outline" className="border-gold text-gold hover:bg-gold hover:text-background uppercase tracking-[0.2em] text-[10px] md:text-xs px-10 py-6 font-semibold shadow-[0_0_20px_rgba(212,175,55,0.15)] transition-all duration-500 rounded-full bg-transparent backdrop-blur-sm">
                            Discover Our Heritage
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
