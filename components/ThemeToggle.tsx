"use client";

import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return <div className="w-10 h-10 rounded-full border border-gold/30 bg-background/50"></div>;

    return (
        <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded-full hover:bg-gold/10 border border-gold/30 transition-all duration-300 flex items-center justify-center text-gold shadow-sm hover:shadow-[0_0_10px_rgba(212,175,55,0.3)]"
            aria-label="Toggle Dark Mode"
        >
            {theme === "dark" ? <Sun size={20} strokeWidth={1.5} /> : <Moon size={20} className="fill-gold/10" strokeWidth={1.5} />}
        </button>
    );
}
