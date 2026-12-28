"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Minus, Plus } from "lucide-react";
import type { ResortConfig, ResortStay } from "@/data/previews/schema";

const MONTHS_AHEAD = 3;
const peso = (amount: number) => `₱${amount.toLocaleString("en-US")}`;
/** Friday, Saturday and Sunday are charged at the weekend rate. */
const isWeekend = (date: Date) => [0, 5, 6].includes(date.getDay());

/** Made-up bookings: the same dates are always taken, and Saturdays fill up first. */
function isTaken(date: Date, part: "day" | "night") {
  const seed = date.getFullYear() * 372 + date.getMonth() * 31 + date.getDate() + (part === "night" ? 5 : 0);
  return (seed * 7919) % 10 < (date.getDay() === 6 ? 7 : 2);
}
const isFree = (date: Date, stay: ResortStay["id"]) =>
  stay === "full" ? !isTaken(date, "day") && !isTaken(date, "night") : !isTaken(date, stay);

const chosen = "border-[#0b4a4c] bg-[#0b4a4c] text-white";
const open = "border-[#0b4a4c]/25 bg-white text-[#0d2b2c] hover:border-[#0b4a4c]";

/** Pick a stay, a free date and the number of guests, and see the full price. Sample data only. */
export function ResortBooking({ config }: { config: ResortConfig }) {
  // Today is only known in the browser, since the page itself is built ahead of time
  const [today, setToday] = useState<Date | null>(null);
  const [monthOffset, setMonthOffset] = useState(0);
  const [stayId, setStayId] = useState<ResortStay["id"]>(config.stays[0].id);
  const [date, setDate] = useState<Date | null>(null);
  const [guests, setGuests] = useState(config.includedGuests);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const now = new Date();
    setToday(new Date(now.getFullYear(), now.getMonth(), now.getDate()));
    // Late in the month there is little left to pick, so start on the next one
    if (now.getDate() > 18) setMonthOffset(1);
  }, []);

  const stay = config.stays.find((s) => s.id === stayId)!;
  const month = today && new Date(today.getFullYear(), today.getMonth() + monthOffset, 1);
  const days = month
    ? Array.from(
        { length: new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate() },
        (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1)
      )
    : [];
  const extra = Math.max(0, guests - config.includedGuests) * config.extraGuestFee;
  const total = date ? (isWeekend(date) ? stay.weekend : stay.weekday) + extra : 0;

  const pickStay = (id: ResortStay["id"]) => {
    setStayId(id);
    setSent(false);
    if (date && !isFree(date, id)) setDate(null);
  };

  return (
    <div className="grid overflow-hidden rounded-2xl bg-white text-[#0d2b2c] [color-scheme:light] lg:grid-cols-[1.35fr_1fr]">
      <div className="p-5 sm:p-8">
        <div role="group" aria-label="Type of stay" className="grid grid-cols-3 gap-2">
          {config.stays.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={s.id === stayId}
              onClick={() => pickStay(s.id)}
              className={`cursor-pointer rounded-lg border px-2 py-3 text-center transition-colors ${
                s.id === stayId ? chosen : open
              }`}
            >
              <span className="block text-sm font-bold sm:text-base">{s.name}</span>
              <span className="mt-0.5 block text-xs opacity-85">{s.hours}</span>
            </button>
          ))}
        </div>

        <div className="mt-7 flex items-center justify-between">
          <button
            type="button"
            aria-label="Previous month"
            disabled={monthOffset === 0}
            onClick={() => setMonthOffset((n) => n - 1)}
            className="cursor-pointer rounded-md p-2.5 hover:bg-[#eaf4f3] disabled:cursor-default disabled:opacity-25"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <p aria-live="polite" className="text-lg font-bold">
            {month?.toLocaleDateString("en-PH", { month: "long", year: "numeric" }) ?? "\u00a0"}
          </p>
          <button
            type="button"
            aria-label="Next month"
            disabled={monthOffset === MONTHS_AHEAD}
            onClick={() => setMonthOffset((n) => n + 1)}
            className="cursor-pointer rounded-md p-2.5 hover:bg-[#eaf4f3] disabled:cursor-default disabled:opacity-25"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Six rows are always kept, so changing month never moves the page */}
        <div className="mt-3 grid min-h-[19.5rem] auto-rows-min grid-cols-7 gap-1.5 sm:min-h-[21.5rem]">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <span key={d} aria-hidden className="pb-1 text-center text-xs font-medium text-[#0d2b2c]/70">
              {d}
            </span>
          ))}
          {days.map((d, i) => {
            const past = d <= today!;
            const free = !past && isFree(d, stayId);
            const selected = date?.getTime() === d.getTime();
            return (
              <button
                key={d.getTime()}
                type="button"
                disabled={!free}
                aria-pressed={selected}
                aria-label={`${d.toLocaleDateString("en-PH", { weekday: "long", month: "long", day: "numeric" })}, ${free ? "free" : "not available"}`}
                onClick={() => {
                  setDate(d);
                  setSent(false);
                }}
                style={i === 0 ? { gridColumnStart: d.getDay() + 1 } : undefined}
                className={`h-10 rounded-md text-sm font-semibold transition-colors sm:h-11 ${
                  selected
                    ? "bg-[#0b4a4c] text-white"
                    : free
                      ? "cursor-pointer bg-[#d9eeec] hover:bg-[#bfe0dd]"
                      : past
                        ? "text-[#0d2b2c]/40"
                        : "text-[#0d2b2c]/55 line-through"
                }`}
              >
                {d.getDate()}
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-sm text-[#0d2b2c]/75">Shaded dates are free. Crossed-out dates are already booked.</p>
      </div>

      <div className="flex flex-col bg-[#eaf4f3] p-5 sm:p-8">
        <div className="flex items-center justify-between gap-4">
          <span className="font-semibold">Guests</span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="One guest fewer"
              disabled={guests <= 1}
              onClick={() => setGuests((n) => n - 1)}
              className={`cursor-pointer rounded-md border p-2.5 disabled:opacity-30 ${open}`}
            >
              <Minus className="h-4 w-4" />
            </button>
            <span aria-live="polite" className="w-7 text-center text-lg font-bold">
              {guests}
            </span>
            <button
              type="button"
              aria-label="One guest more"
              disabled={guests >= config.maxGuests}
              onClick={() => setGuests((n) => n + 1)}
              className={`cursor-pointer rounded-md border p-2.5 disabled:opacity-30 ${open}`}
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>
        <p className="mt-2 text-sm text-[#0d2b2c]/75">
          Up to {config.includedGuests} included, then {peso(config.extraGuestFee)} each.
        </p>

        <div className="mt-6 min-h-[11rem] border-t border-[#0b4a4c]/20 pt-6">
          {date ? (
            <dl className="space-y-2.5">
              <div className="flex justify-between gap-4">
                <dt>{stay.name}</dt>
                <dd className="text-right font-semibold">
                  {date.toLocaleDateString("en-PH", { weekday: "short", month: "short", day: "numeric" })}
                </dd>
              </div>
              {extra > 0 && (
                <div className="flex justify-between gap-4">
                  <dt>{guests - config.includedGuests} extra guests</dt>
                  <dd className="font-semibold">{peso(extra)}</dd>
                </div>
              )}
              <div className="flex items-baseline justify-between gap-4 pt-2">
                <dt className="font-bold">Total</dt>
                <dd className="text-3xl font-extrabold tracking-[-0.02em]">{peso(total)}</dd>
              </div>
              <div className="flex justify-between gap-4 text-sm">
                <dt>Down payment to reserve (50%)</dt>
                <dd className="font-semibold">{peso(total / 2)}</dd>
              </div>
            </dl>
          ) : (
            <p className="text-lg leading-snug font-semibold">Pick a free date to see the full price.</p>
          )}
        </div>

        <button
          type="button"
          disabled={!date}
          onClick={() => setSent(true)}
          className="mt-auto w-full cursor-pointer rounded-lg bg-[#ffc45c] px-5 py-4 font-bold text-[#0d2b2c] transition-colors hover:bg-[#ffd384] disabled:cursor-default disabled:opacity-50"
        >
          Book this date
        </button>
        <p role="status" className="mt-3 min-h-[3.75rem] text-sm leading-snug">
          {sent
            ? "This is a sample, so nothing was booked. On your site, the date would close and you would be notified."
            : "Sample calendar and prices."}
        </p>
      </div>
    </div>
  );
}
