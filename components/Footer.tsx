import Link from "next/link";

export default function Footer() {
    return (
        <footer className="w-full bg-gradient-to-r from-[#cca038] via-[#dfbd6a] to-[#997722] border-t border-white/20 py-6 px-6 md:px-10 mt-0">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
                {/* Left */}
                <div className="flex-1 text-center md:text-left">
                    <h2 className="text-xl font-playfair font-bold text-zinc-900 tracking-wider">Ghion Hotel</h2>
                    <p className="text-zinc-800 text-xs mt-1 max-w-xs md:mx-0 mx-auto">Where Tradition Meets Luxury since 1951.</p>
                </div>

                {/* Middle */}
                <div className="flex-1 flex justify-center gap-6 text-xs uppercase tracking-widest text-zinc-900 font-semibold">
                    <Link href="#about" className="hover:text-background transition-colors">About</Link>
                    <Link href="#services" className="hover:text-background transition-colors">Services</Link>
                    <Link href="#contact" className="hover:text-background transition-colors">Contact</Link>
                </div>

                {/* Right */}
                <div className="flex-1 flex justify-center md:justify-end gap-4">
                    {/* Dummy Social Icons */}
                    <div className="w-8 h-8 text-xs rounded-full border border-black/30 flex items-center justify-center text-zinc-900 hover:text-white hover:border-white transition-all cursor-pointer">
                        F
                    </div>
                    <div className="w-8 h-8 text-xs rounded-full border border-black/30 flex items-center justify-center text-zinc-900 hover:text-white hover:border-white transition-all cursor-pointer">
                        I
                    </div>
                    <div className="w-8 h-8 text-xs rounded-full border border-black/30 flex items-center justify-center text-zinc-900 hover:text-white hover:border-white transition-all cursor-pointer">
                        X
                    </div>
                </div>
            </div>
            <div className="text-center text-zinc-800 text-[10px] mt-6">
                © {new Date().getFullYear()} Ghion Hotel. All rights reserved.
            </div>
        </footer>
    );
}
