import { MapPin } from "lucide-react";
import type { ResortConfig } from "@/data/previews/schema";
import { ResortBooking } from "./ResortBooking";

/** Stands in for the resort's own photo: a villa and a steaming pool at dusk, below the mountain. */
function PoolAtDusk() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 800"
      preserveAspectRatio="xMidYMax slice"
      className="absolute right-0 bottom-0 h-[26rem] w-[46.8rem] max-w-none sm:h-full sm:w-full"
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#062a33" />
          <stop offset="0.55" stopColor="#0e5257" />
          <stop offset="0.8" stopColor="#d98a5b" />
        </linearGradient>
        <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5fd0c8" />
          <stop offset="1" stopColor="#0c6a70" />
        </linearGradient>
        <filter id="steam" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="26" />
        </filter>
      </defs>
      <rect width="1440" height="800" fill="url(#sky)" />
      <path d="M0 520 230 420 420 455 700 262 800 300 890 268 1120 430 1440 380V640H0Z" fill="#0a3b41" />
      <path d="M0 560 300 510 640 545 980 500 1440 540V660H0Z" fill="#082f35" />
      {/* Villa */}
      <path d="M850 430 1090 350 1330 430V450H850Z" fill="#052329" />
      <rect x="880" y="448" width="420" height="152" fill="#0b3338" />
      {[905, 1005, 1105, 1205].map((x) => (
        <rect key={x} x={x} y="478" width="70" height="122" fill="#ffc45c" opacity={x === 1105 ? 0.55 : 0.95} />
      ))}
      {/* Palms */}
      {[
        [770, 1],
        [1375, 1.25],
      ].map(([x, size]) => (
        <g key={x} transform={`translate(${x} 610) scale(${size})`} stroke="#04191e" strokeLinecap="round" fill="none">
          <path d="M0 0C-6-80 6-150 0-230" strokeWidth="11" />
          <path
            d="M0-230C-40-275-90-262-112-216M0-230C-30-300-74-316-110-300M0-230C10-300 52-318 92-300M0-230C40-272 92-258 108-208M0-230C-20-210-52-190-58-150M0-230C22-208 50-188 58-146"
            strokeWidth="13"
          />
        </g>
      ))}
      {/* Pool */}
      <rect y="600" width="1440" height="200" fill="#0d3a3e" />
      <path d="M560 640H1300L1440 800H420Z" fill="url(#water)" />
      {[905, 1005, 1105, 1205].map((x, i) => (
        <path key={x} d={`M${x} 652h60l${14 + i * 5} 92h-70Z`} fill="#ffc45c" opacity="0.28" />
      ))}
      <g fill="#ffffff" filter="url(#steam)">
        <ellipse cx="720" cy="620" rx="120" ry="34" opacity="0.32" />
        <ellipse cx="960" cy="640" rx="170" ry="30" opacity="0.26" />
        <ellipse cx="1180" cy="612" rx="120" ry="40" opacity="0.2" />
      </g>
    </svg>
  );
}

export function ResortPreview({ config }: { config: ResortConfig }) {
  const lowest = Math.min(...config.stays.map((s) => s.weekday));

  return (
    <div className="min-h-screen bg-white text-[#0d2b2c] [color-scheme:light]">
      {/* Always shown on a sample: nobody should take this for the resort's real booking page */}
      {config.isConceptDemo && (
        <p className="bg-[#04191e] px-5 py-3 text-center text-sm leading-snug text-white">
          Sample site by Renz Gorre IT Services. It does not take real bookings.{" "}
          <a href="/resort-websites" className="font-semibold whitespace-nowrap underline underline-offset-4">
            Get one for your resort
          </a>
        </p>
      )}

      <header className="relative isolate flex min-h-[47rem] sm:min-h-[40rem] flex-col overflow-hidden bg-[#062a33] text-white lg:min-h-[43rem]">
        <PoolAtDusk />
        <div className="absolute inset-0 bg-gradient-to-b from-[#062a33]/80 via-[#062a33]/35 to-transparent" />
        <div className="relative mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-6 sm:px-6">
          <span className="text-xl font-bold tracking-[-0.02em] sm:text-2xl">{config.businessName}</span>
          <a
            href="#book"
            className="shrink-0 rounded-lg bg-white/15 px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-white/25"
          >
            Check dates
          </a>
        </div>
        <div className="relative mx-auto w-full max-w-6xl px-5 pt-10 sm:px-6 lg:pt-16">
          <h1 className="max-w-[15ch] text-[2.6rem] leading-[1.04] font-extrabold tracking-[-0.03em] text-balance sm:text-6xl">
            {config.tagline}
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-white/90">{config.subheadline}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href="#book"
              className="rounded-lg bg-[#ffc45c] px-6 py-4 font-bold text-[#0d2b2c] transition-colors hover:bg-[#ffd384]"
            >
              See free dates
            </a>
            <span className="font-semibold">From ₱{lowest.toLocaleString("en-US")} for the whole place</span>
          </div>
        </div>
      </header>

      <main>
        <section id="book" className="bg-[#0b4a4c] py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="px-1 text-3xl sm:px-0 font-extrabold tracking-[-0.025em] text-white sm:text-4xl">Book your date</h2>
            <div className="mt-7">
              <ResortBooking config={config} />
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <h2 className="text-3xl font-extrabold tracking-[-0.025em] sm:text-4xl">What you get</h2>
            <dl className="mt-8 grid gap-x-10 sm:grid-cols-2">
              {config.amenities.map((item) => (
                <div key={item.title} className="border-t border-[#0b4a4c]/20 py-5">
                  <dt className="text-lg font-bold">{item.title}</dt>
                  <dd className="mt-1 text-[#0d2b2c]/80">{item.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <footer className="bg-[#04191e] py-10 text-white">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-5 sm:flex-row sm:px-6">
          <p className="font-bold">{config.businessName}</p>
          <p className="flex items-center gap-2 text-white/80">
            <MapPin className="h-4 w-4" />
            {config.location}
          </p>
          <p className="text-white/80">{config.phone}</p>
        </div>
      </footer>
    </div>
  );
}
