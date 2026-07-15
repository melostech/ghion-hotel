"use client";

import { useState } from "react";
import { CalendarDays, Users, BedDouble, Search } from "lucide-react";

const ROOM_TYPES = [
  "Standard Queen Size Bed (Imperial)",
  "Twin Bed (Imperial)",
  "Junior Suite Room (Imperial)",
  "Family Suite Room (Bungalow)",
  "Family Standard Room (Bungalow)",
  "Rivera Family Apartment (Ground Floor)",
  "Rivera Family Standard Room (First Floor)",
  "Standard Room, Medium Size (Ground & First Floor)",
  "Standard Room, King Size Bed (New Wing)",
  "Twin Room (New Wing)",
];

export default function BookingWidget() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="relative z-30 mx-6 lg:mx-auto max-w-5xl -mt-16 md:-mt-20">
      <div className="bg-ivory border border-gold/40 shadow-2xl px-6 py-8 md:px-10 md:py-10">
        <div className="flex items-center gap-3 mb-7">
          <span className="tricolor-ribbon" aria-hidden>
            <span></span><span></span><span></span>
          </span>
          <p className="plaque">Check Availability</p>
        </div>

        {submitted ? (
          <div className="py-6 text-center">
            <p className="font-display text-xl text-walnut mb-2">
              Thank you &mdash; your enquiry has been noted.
            </p>
            <p className="text-sm text-walnut/70 max-w-md mx-auto">
              Our reservations desk will confirm availability shortly. For
              immediate assistance, call{" "}
              <a href="tel:+251115513222" className="text-burgundy underline underline-offset-2">
                +251 11 551 3222
              </a>
              .
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="mt-6 text-xs tracking-[0.14em] uppercase font-semibold text-gold hover:text-eth-red transition-colors"
            >
              New Search
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="grid gap-6 md:grid-cols-[1fr_1fr_1.4fr_auto] items-end"
          >
            <label className="flex flex-col gap-2">
              <span className="text-[0.7rem] tracking-[0.14em] uppercase text-walnut/60 flex items-center gap-1.5">
                <CalendarDays size={13} className="text-gold" />
                Check-in
              </span>
              <input
                required
                type="date"
                className="border border-stone-light bg-white/60 px-3 py-2.5 text-sm text-walnut focus:outline-none focus:border-gold"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-[0.7rem] tracking-[0.14em] uppercase text-walnut/60 flex items-center gap-1.5">
                <CalendarDays size={13} className="text-gold" />
                Check-out
              </span>
              <input
                required
                type="date"
                className="border border-stone-light bg-white/60 px-3 py-2.5 text-sm text-walnut focus:outline-none focus:border-gold"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-[0.7rem] tracking-[0.14em] uppercase text-walnut/60 flex items-center gap-1.5">
                <BedDouble size={13} className="text-gold" />
                Room Type
              </span>
              <select
                required
                defaultValue=""
                className="border border-stone-light bg-white/60 px-3 py-2.5 text-sm text-walnut focus:outline-none focus:border-gold"
              >
                <option value="" disabled>
                  Select a room type
                </option>
                {ROOM_TYPES.map((room) => (
                  <option key={room} value={room}>
                    {room}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="submit"
              className="flex items-center justify-center gap-2 bg-forest-deep text-ivory text-sm tracking-[0.14em] uppercase font-semibold px-6 py-3 hover:bg-eth-green transition-colors"
            >
              <Search size={15} />
              Search
            </button>
          </form>
        )}

        <p className="mt-5 text-[0.7rem] text-walnut/50 flex items-center gap-1.5">
          <Users size={12} />
          Group or event booking? Contact our reservations desk directly for
          personal assistance.
        </p>
      </div>
    </div>
  );
}
