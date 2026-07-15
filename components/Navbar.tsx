"use client";

import Link from 'next/link';
import ThemeToggle from './ThemeToggle';
import { Button } from './ui/button';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { cn } from '@/lib/utils';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Navbar() {
    const navLinks = ['Home', 'About Us', 'Services', 'Accommodation', 'Gallery', 'Contact'];
    const navRef = useRef<HTMLElement>(null);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useGSAP(() => {
        gsap.from(navRef.current, {
            y: -100,
            opacity: 0,
            duration: 1.2,
            ease: "power3.out",
        });
    });

    return (
        <nav
            ref={navRef}
            className={cn(
                "fixed top-0 w-full z-50 transition-all duration-500 shadow-sm",
                scrolled
                    ? "bg-background/95 backdrop-blur-md border-b border-gold/30 text-foreground"
                    : "bg-transparent backdrop-blur-sm border-b border-transparent text-white"
            )}
        >
            <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">

                    {/* Left: Pacifico Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        <Link
                            href="/"
                            className="text-2xl md:text-3xl text-gold font-pacifico drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] hover:opacity-80 transition-opacity"
                        >
                            Ghion Hotel
                        </Link>
                    </div>

                    {/* Middle: Links */}
                    <div className="hidden lg:flex space-x-6 xl:space-x-8">
                        {navLinks.map((item) => (
                            <Link
                                key={item}
                                href={`#${item.toLowerCase().replace(' ', '-')}`}
                                className={cn(
                                    "transition-colors uppercase tracking-widest text-[10px] xl:text-xs font-semibold drop-shadow-sm",
                                    scrolled ? "hover:text-gold" : "text-gray-200 hover:text-white"
                                )}
                            >
                                {item}
                            </Link>
                        ))}
                    </div>

                    {/* Right: Theme Toggle & Book Now */}
                    <div className="hidden lg:flex items-center space-x-4">
                        {scrolled && <ThemeToggle />}
                        <Button className="uppercase tracking-widest text-xs font-bold shadow-[0_0_15px_rgba(212,175,55,0.3)] hover:shadow-[0_0_20px_rgba(212,175,55,0.5)] transition-all duration-300">
                            Book Now
                        </Button>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="lg:hidden flex items-center space-x-4">
                        {scrolled && <ThemeToggle />}
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <button className={cn("transition-colors", scrolled ? "text-foreground hover:text-gold" : "text-white")}>
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                                    </svg>
                                </button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-48 bg-background border-gold/20">
                                {navLinks.map((item) => (
                                    <DropdownMenuItem key={item} asChild>
                                        <Link href={`#${item.toLowerCase().replace(' ', '-')}`} className="w-full uppercase text-xs font-semibold hover:text-gold cursor-pointer">
                                            {item}
                                        </Link>
                                    </DropdownMenuItem>
                                ))}
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>
            </div>
        </nav>
    );
}
