"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Button from "@/components/ui/Button";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  const gateTransition = { duration: reduceMotion ? 0 : 1.4, ease: [0.76, 0, 0.24, 1] as const };

  return (
    <section className="relative h-svh min-h-[640px] w-full overflow-hidden bg-forest-deep">
      {/* Garden photograph, revealed as the gates open */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero/garden-pool.jpg"
          alt="The gardens of Ghion Hotel, Addis Ababa"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/20 to-forest-deep/50" />
      </div>

      {/* Curtain panels — draped in a "V", parting like a stage curtain */}
      <motion.div
        initial={{ x: 0 }}
        animate={{ x: "-100%" }}
        transition={{ delay: reduceMotion ? 0 : 0.5, ...gateTransition }}
        className="absolute inset-y-0 left-0 w-1/2 bg-forest-deep z-20"
        style={
          reduceMotion
            ? { display: "none" }
            : { clipPath: "polygon(0% 0%, 100% 0%, 100% 78%, 42% 100%, 0% 100%)" }
        }
      >
        <div
          className="absolute right-0 top-0 bottom-0 w-px bg-gold/50"
          style={{ clipPath: "inherit" }}
        />
        <div className="absolute right-6 top-10 w-px h-16 bg-gold/40" />
      </motion.div>
      <motion.div
        initial={{ x: 0 }}
        animate={{ x: "100%" }}
        transition={{ delay: reduceMotion ? 0 : 0.5, ...gateTransition }}
        className="absolute inset-y-0 right-0 w-1/2 bg-forest-deep z-20"
        style={
          reduceMotion
            ? { display: "none" }
            : { clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 58% 100%, 0% 78%)" }
        }
      >
        <div className="absolute left-6 top-10 w-px h-16 bg-gold/40" />
      </motion.div>

      {/* Gold seam tracing the V, faded out with the curtains */}
      {!reduceMotion && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="absolute inset-x-0 bottom-0 h-[22%] z-20 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, transparent, rgba(184,137,43,0.25))",
            clipPath: "polygon(42% 0%, 58% 0%, 50% 100%)",
          }}
        />
      )}

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduceMotion ? 0 : 2.1, duration: 0.8 }}
          className="plaque justify-center text-gold-bright mb-6"
        >
          <span className="hidden sm:inline">Addis Ababa</span>
          <span className="sm:hidden">Est. 1951</span>
          <span aria-hidden className="mx-1">
            &middot;
          </span>
          Est. 1951
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduceMotion ? 0 : 2.3, duration: 0.9 }}
          className="font-display text-ivory text-4xl sm:text-5xl md:text-7xl leading-[1.05] max-w-4xl"
        >
          A Garden Palace,
          <br />
          <span className="italic text-gold-bright font-normal">
            Living in History
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduceMotion ? 0 : 2.5, duration: 0.9 }}
          className="mt-6 max-w-xl text-ivory/80 text-base md:text-lg leading-relaxed"
        >
          Once an imperial residence, now Addis Ababa&rsquo;s grandest garden
          hotel &mdash; home to sprawling grounds, the storied African Jazz
          Village, and decades of Ethiopian hospitality.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduceMotion ? 0 : 2.7, duration: 0.9 }}
          className="mt-10 flex flex-col sm:flex-row gap-4"
        >
          <Button href="/booking" variant="primary">
            Check Availability
          </Button>
          <Button href="/imperial-legacy" variant="outline">
            Discover Our History
          </Button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: reduceMotion ? 0 : 3, duration: 1 }}
        className="absolute bottom-8 inset-x-0 flex justify-center z-10"
      >
        <ChevronDown className="text-gold animate-bounce" size={28} />
      </motion.div>
    </section>
  );
}
