"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const SESSION_KEY = "ghion-intro-seen";

export default function LoadingScreen() {
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);
  const [needleDown, setNeedleDown] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const seen = sessionStorage.getItem(SESSION_KEY);
    const timers: ReturnType<typeof setTimeout>[] = [];

    if (seen) {
      timers.push(setTimeout(() => setReady(true), 0));
      return () => timers.forEach(clearTimeout);
    }

    timers.push(setTimeout(() => setVisible(true), 0));

    if (reduceMotion) {
      sessionStorage.setItem(SESSION_KEY, "1");
      timers.push(
        setTimeout(() => {
          setVisible(false);
          setReady(true);
        }, 0)
      );
      return () => timers.forEach(clearTimeout);
    }

    const needleTimer = setTimeout(() => setNeedleDown(true), 500);
    const doneTimer = setTimeout(() => {
      sessionStorage.setItem(SESSION_KEY, "1");
      setVisible(false);
      setReady(true);
    }, 3000);

    return () => {
      clearTimeout(needleTimer);
      clearTimeout(doneTimer);
    };
  }, [reduceMotion]);

  return (
    <>
      <AnimatePresence>
        {visible && (
          <motion.div
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] bg-forest-deep flex flex-col items-center justify-center gap-8"
          >
            <div className="relative w-40 h-40 sm:w-52 sm:h-52">
              {/* Vinyl record */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  repeat: Infinity,
                  ease: "linear",
                  duration: 1.8,
                }}
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    "repeating-radial-gradient(circle, #14201a 0px, #14201a 2px, #0c1510 3px, #0c1510 4px)",
                  boxShadow: "0 0 40px rgba(184,137,43,0.15)",
                }}
              >
                {/* label */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gold flex items-center justify-center border-2 border-gold-bright">
                    <span className="font-display italic text-forest-deep text-[0.6rem] sm:text-xs text-center leading-tight px-1">
                      Ghion
                    </span>
                  </div>
                </div>
                <div className="absolute inset-0 rounded-full border border-gold/10" />
              </motion.div>

              {/* Tonearm */}
              <motion.div
                initial={{ rotate: -28 }}
                animate={{ rotate: needleDown ? 0 : -28 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="absolute -top-3 -right-6 w-16 h-16 sm:w-20 sm:h-20 origin-top-right"
              >
                <div className="absolute top-0 right-0 w-2.5 h-2.5 rounded-full bg-gold-bright" />
                <div className="absolute top-1 right-1 w-[3px] h-14 sm:h-16 bg-gold-bright/80 origin-top rotate-[18deg]" />
              </motion.div>
            </div>

            <div className="flex flex-col items-center gap-3">
              <p className="plaque justify-center text-gold-bright">
                African Jazz Village
              </p>
              <p className="font-display italic text-ivory/70 text-sm">
                Entering the gardens of Ghion Hotel&hellip;
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {!visible && !ready && <div className="fixed inset-0 z-[100] bg-forest-deep" />}
    </>
  );
}
