"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

const services = [
    { name: "Luxury Suite", price: "$499 / night", img: "/ghion1.jpg" },
    { name: "Spa & Wellness", price: "$150 / session", img: "/ghion2.jpg" },
    { name: "Fine Dining", price: "$200 / couple", img: "/ghion3.jpg" },
    { name: "Conference Hall", price: "$1000 / day", img: "/ghion1.jpg" },
    { name: "Poolside Cabana", price: "$120 / day", img: "/ghion2.jpg" },
    { name: "Airport Transfer", price: "$80 / trip", img: "/ghion3.jpg" },
    { name: "Guided City Tour", price: "$150 / person", img: "/ghion1.jpg" },
    { name: "Cultural Night", price: "$90 / person", img: "/ghion2.jpg" },
];

export default function Services() {
    const container = useRef<HTMLDivElement>(null);
    const scrollWrapper = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        if (!scrollWrapper.current || !container.current) return;

        // We explicitly calculate horizontal travel distance and use invalidateOnRefresh to handle resize/layout changes
        let getWidth = () => (scrollWrapper.current ? scrollWrapper.current.scrollWidth - document.documentElement.clientWidth : 0);

        gsap.to(scrollWrapper.current, {
            x: () => -getWidth(),
            ease: "none",
            scrollTrigger: {
                trigger: container.current,
                pin: true,
                pinSpacing: true, // Forces layout to grow so next section doesn't overlap
                scrub: 1,
                end: () => "+=" + getWidth(),
                invalidateOnRefresh: true, // Crucial for dynamic React layouts
            }
        });

    }, { scope: container });

    return (
        <section ref={container} className="h-screen w-full overflow-hidden bg-gradient-to-bl from-[#cca038] via-[#e8c56c] to-[#997722] border-y border-gold/50 flex flex-col justify-center relative">
            <div className="absolute top-12 md:top-24 left-10 lg:left-24 z-10 text-zinc-900 drop-shadow-sm text-3xl md:text-5xl font-playfair font-bold">
                Curated Services
            </div>
            <div ref={scrollWrapper} className="flex h-3/5 items-center w-max pl-10 pr-10 lg:pl-24 lg:pr-12 gap-8 mt-10 md:mt-0">
                {services.map((svc, i) => (
                    <div key={i} className="service-item relative w-[280px] h-[380px] md:w-[350px] md:h-[450px] shrink-0 border border-white/30 rounded-lg overflow-hidden group shadow-2xl cursor-pointer">
                        <div className="absolute inset-0 bg-cover bg-center transition-transform duration-[2s] group-hover:scale-110" style={{ backgroundImage: `url('${svc.img}')` }}></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-70 transition-opacity duration-700"></div>
                        <div className="absolute bottom-6 left-6 right-6 flex flex-col gap-2">
                            <h3 className="text-white text-3xl font-playfair font-semibold">{svc.name}</h3>
                            <div className="flex justify-between items-center mt-2">
                                <p className="text-gold font-mono text-sm tracking-widest">{svc.price}</p>
                                <div className="text-background bg-gold w-8 h-8 flex items-center justify-center rounded-full font-bold group-hover:bg-white transition-colors duration-300">
                                    +
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
