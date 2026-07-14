"use client";

import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";

export default function AboutUs() {
    const sectionRef = useRef<HTMLElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 75%",
                end: "bottom 20%",
                toggleActions: "play none none reverse",
            }
        });

        tl.fromTo(textRef.current,
            { x: -50, opacity: 0 },
            { x: 0, opacity: 1, duration: 1, ease: "power3.out" }
        ).fromTo(videoRef.current,
            { x: 50, opacity: 0 },
            { x: 0, opacity: 1, duration: 1, ease: "power3.out" },
            "-=0.6"
        );

        return () => {
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, []);

    return (
        <section id="about-us" ref={sectionRef} className="py-24 bg-background w-full overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Left Text Column */}
                    <div ref={textRef} className="flex flex-col space-y-6">
                        <span className="uppercase tracking-[0.2em] text-xs text-gold font-semibold">
                            About Us
                        </span>
                        <h2 className="text-4xl md:text-5xl font-playfair font-bold text-foreground leading-tight">
                            A Legacy of <br /> <span className="text-gold italic">Elegance</span>
                        </h2>
                        <div className="w-20 h-1 bg-gold/50 rounded-full mt-2 mb-4"></div>

                        <p className="text-foreground/80 leading-relaxed font-light text-sm md:text-base">
                            Built in 1951 by Emperor Haile Selassie, Ghion Hotel has stood as a symbol of authentic Ethiopian hospitality for over seven decades. Nestled in the heart of Addis Ababa, our expansive botanical gardens and historic architecture provide an oasis of serenity amid the bustling capital.
                        </p>
                        <p className="text-foreground/80 leading-relaxed font-light text-sm md:text-base mb-6">
                            Renowned for hosting royalty, dignitaries, and global travelers, Ghion Hotel seamlessly blends modern luxury with rich cultural heritage, ensuring every stay is an unforgettable journey through time.
                        </p>

                        <div className="pt-4">
                            <Link href="/about" className="group inline-flex items-center text-gold hover:text-gold-glitch transition-colors font-medium">
                                <span className="uppercase tracking-wider text-xs border-b border-transparent group-hover:border-gold transition-colors pb-1">
                                    Read More
                                </span>
                                <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>
                    </div>

                    {/* Right Image Column */}
                    <div ref={videoRef} className="relative w-full aspect-[4/5] md:aspect-auto md:h-[600px] rounded-3xl overflow-hidden shadow-[0_0_40px_rgba(212,175,55,0.15)] flex justify-center items-center group cursor-pointer">
                        <div
                            className="absolute inset-0 bg-[url('/ghion3.jpg')] bg-cover bg-center transition-all duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)] grayscale group-hover:grayscale-0 group-hover:scale-105"
                        />
                    </div>

                </div>
            </div>
        </section>
    );
}
