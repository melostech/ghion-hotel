import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M13.5 21v-7.5H16l.5-3.5h-3V7.8c0-1 .3-1.7 1.8-1.7H16.5V3.1C16 3 15 3 13.9 3 11.5 3 10 4.5 10 7.4v2.6H7.5V13.5H10V21h3.5Z" />
    </svg>
  );
}

function YoutubeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M21.6 7.2s-.2-1.5-.8-2.1c-.8-.8-1.7-.8-2.1-.9C15.9 4 12 4 12 4h0s-3.9 0-6.7.2c-.4 0-1.3.1-2.1.9-.6.6-.8 2.1-.8 2.1S2.2 9 2.2 10.7v1.6C2.2 14 2.4 15.8 2.4 15.8s.2 1.5.8 2.1c.8.8 1.8.8 2.3.9 1.7.1 6.5.2 6.5.2s3.9 0 6.7-.2c.4 0 1.3-.1 2.1-.9.6-.6.8-2.1.8-2.1s.2-1.7.2-3.5v-1.6c0-1.7-.2-3.5-.2-3.5ZM9.9 14.6V8.9l5.4 2.9-5.4 2.8Z" />
    </svg>
  );
}

function TelegramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="m21 4-3 16.5-6-4.2-3 2.7.6-4.8L19 5.7 6.3 12.9 3 11.8 21 4Z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-forest-deep text-ivory/90">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-2xl text-ivory mb-4">
            Ghion <span className="text-gold italic font-normal">Hotel</span>
          </p>
          <p className="text-sm leading-relaxed text-ivory/70 max-w-sm">
            A former imperial residence turned garden-palace hotel in the
            heart of Addis Ababa &mdash; open since 1951, and home to the
            African Jazz Village.
          </p>
          <div className="flex items-center gap-4 mt-6">
            <a href="https://web.facebook.com/profile.php?id=61573395211084" aria-label="Facebook" className="text-ivory/70 hover:text-gold transition-colors">
              <FacebookIcon width={18} height={18} />
            </a>
            <a href="https://www.youtube.com/watch?v=NQ0iXrsc9tU" aria-label="YouTube" className="text-ivory/70 hover:text-gold transition-colors">
              <YoutubeIcon width={18} height={18} />
            </a>
            <a href="http://t.me/Ghionhotel2025" aria-label="Telegram" className="text-ivory/70 hover:text-gold transition-colors">
              <TelegramIcon width={18} height={18} />
            </a>
          </div>
        </div>

        <div>
          <p className="plaque mb-4">Explore</p>
          <ul className="space-y-2.5 text-sm text-ivory/70">
            <li><Link href="/about" className="hover:text-gold transition-colors">About Us</Link></li>
            <li><Link href="/imperial-legacy" className="hover:text-gold transition-colors">Imperial Legacy</Link></li>
            <li><Link href="/rooms" className="hover:text-gold transition-colors">Rooms &amp; Suites</Link></li>
            <li><Link href="/gallery" className="hover:text-gold transition-colors">Gallery</Link></li>
          </ul>
        </div>

        <div>
          <p className="plaque mb-4">Contact</p>
          <ul className="space-y-3 text-sm text-ivory/70">
            <li className="flex items-start gap-2.5">
              <MapPin size={16} className="mt-0.5 shrink-0 text-gold" />
              <span>Ras Desta Damtew Ave, Addis Ababa, Ethiopia</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone size={16} className="mt-0.5 shrink-0 text-gold" />
              <span>+251 11 551 3222</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail size={16} className="mt-0.5 shrink-0 text-gold" />
              <span>info@ghionhotel.com.et</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-6 text-xs text-ivory/50 flex flex-col sm:flex-row justify-between gap-2">
          <span>&copy; {new Date().getFullYear()} Ghion Hotels Enterprise. All rights reserved.</span>
          <span>Addis Ababa, Ethiopia</span>
        </div>
      </div>
    </footer>
  );
}
