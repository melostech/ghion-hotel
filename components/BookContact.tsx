import { Button } from "./ui/button";

export default function BookContact() {
    return (
        <section className="relative w-full min-h-[80vh] flex items-center justify-center py-20 px-4 mt-20">
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-cover bg-center bg-fixed" style={{ backgroundImage: "url('/ghion3.jpg')" }}></div>
                <div className="absolute inset-0 bg-black/70 backdrop-blur-[2px]"></div>
            </div>

            <div className="relative z-10 w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20">
                {/* Book Now */}
                <div className="bg-zinc-950/80 p-8 md:p-12 rounded-xl border border-gold/30 shadow-2xl backdrop-blur-md">
                    <h2 className="text-3xl md:text-5xl font-playfair text-white mb-6">Reserve Your Stay</h2>
                    <p className="text-gray-300 mb-8 font-light">Experience the perfect blend of rich Ethiopian heritage and modern luxury. Book directly with us for the best rates.</p>
                    <form className="flex flex-col gap-4">
                        <input type="date" className="p-3 bg-zinc-900 border border-zinc-700 text-white rounded focus:border-gold focus:outline-none transition-colors" />
                        <input type="number" placeholder="Guests" className="p-3 bg-zinc-900 border border-zinc-700 text-white rounded focus:border-gold focus:outline-none transition-colors" />
                        <Button type="button" className="w-full bg-gold text-background hover:bg-white text-lg font-bold py-6 mt-4 uppercase tracking-widest transition-all">Check Availability</Button>
                    </form>
                </div>

                {/* Contact Us */}
                <div className="flex flex-col justify-center">
                    <h2 className="text-3xl md:text-5xl font-playfair text-gold mb-6">Get in Touch</h2>
                    <p className="text-gray-300 mb-8 font-light leading-relaxed">Whether you're planning a grand event or seeking a tranquil getaway, our dedicated team is here to assist you.</p>

                    <div className="flex flex-col gap-6 text-white mb-10">
                        <div>
                            <p className="text-gold font-mono text-xs uppercase tracking-widest mb-1">Address</p>
                            <p className="font-light">Ras Desta Damtew Road, Addis Ababa, Ethiopia</p>
                        </div>
                        <div>
                            <p className="text-gold font-mono text-xs uppercase tracking-widest mb-1">Phone</p>
                            <p className="font-light">+251 11 551 3222</p>
                        </div>
                        <div>
                            <p className="text-gold font-mono text-xs uppercase tracking-widest mb-1">Email</p>
                            <p className="font-light">reservations@ghionhotel.com</p>
                        </div>
                    </div>

                    <button className="text-left text-gold underline underline-offset-8 hover:text-white transition-colors duration-300 w-fit tracking-wide">
                        Send us a message
                    </button>
                </div>
            </div>
        </section>
    );
}
