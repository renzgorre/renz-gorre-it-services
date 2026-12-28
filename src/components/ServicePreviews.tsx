/** Sample UI screens for the custom systems, store, and IT services. */

const BOOKINGS = [
  { label: "Table 10 · 2 seats", detail: "5-min hold active", state: "Confirmed" },
  { label: "Shift report #204", detail: "Vessel call · 12 crew", state: "Approved" },
  { label: "Client booking", detail: "Thu, 2:00 PM slot", state: "Scheduled" },
];

export function BookingSystemPreview() {
  return (
    <div aria-hidden className="card-cobalt rounded-xl p-5 sm:p-6">
      <div className="flex items-baseline justify-between gap-4">
        <span className="text-lg font-bold">Live operations</span>
        <span className="text-sm text-fg/70">No manual spreadsheets</span>
      </div>
      <ul className="mt-4 divide-y divide-fg/12">
        {BOOKINGS.map((row) => (
          <li key={row.label} className="flex items-center justify-between gap-3 py-3">
            <span className="min-w-0">
              <span className="block truncate font-medium">{row.label}</span>
              <span className="block truncate text-sm text-fg/65">{row.detail}</span>
            </span>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-fg/20 px-2.5 py-1 text-xs font-medium text-fg/90">
              <span className="h-1.5 w-1.5 rounded-full bg-[#5fd39a]" />
              {row.state}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const ORDER = [
  { name: "Starter Roast Box (250g)", price: "$24" },
  { name: "Ceramic Pour-Over Kit", price: "$38" },
];

export function CheckoutPreview() {
  return (
    <div aria-hidden className="card-cobalt rounded-xl p-5 sm:p-6">
      <div className="flex items-baseline justify-between gap-4">
        <span className="text-lg font-bold">Your order</span>
        <span className="text-sm text-fg/65">Express dispatch</span>
      </div>
      <dl className="mt-5 space-y-3">
        {ORDER.map((item) => (
          <div key={item.name} className="flex justify-between gap-4 text-fg/80">
            <dt>{item.name}</dt>
            <dd className="tabular-nums">{item.price}</dd>
          </div>
        ))}
        <div className="flex justify-between gap-4 border-t border-fg/15 pt-3 text-lg font-bold">
          <dt>Total</dt>
          <dd className="tabular-nums">$62</dd>
        </div>
      </dl>
      <div className="mt-5 grid grid-cols-3 gap-2 text-center text-sm">
        <span className="rounded-md border border-accent py-2.5 font-medium">Card</span>
        <span className="rounded-md border border-fg/20 py-2.5 text-fg/75">Wallet</span>
        <span className="rounded-md border border-fg/20 py-2.5 text-fg/75">Bank</span>
      </div>
      <p className="mt-3 rounded-md bg-accent py-3 text-center font-semibold text-on-accent">Pay $62</p>
    </div>
  );
}

const SYSTEMS = [
  { name: "Web address", detail: "yourbusiness.com", state: "Connected" },
  { name: "Business email", detail: "hello@yourbusiness.com", state: "Receiving" },
  { name: "Secure connection", detail: "Renews automatically", state: "Active" },
  { name: "Backup copy", detail: "Every night", state: "Up to date" },
];

export function SystemsPreview() {
  return (
    <ul aria-hidden className="divide-y divide-fg/12 card-cobalt rounded-xl px-5 sm:px-6">
      {SYSTEMS.map((system) => (
        <li key={system.name} className="flex items-center justify-between gap-4 py-[1.05rem]">
          <span className="min-w-0">
            <span className="block font-medium">{system.name}</span>
            <span className="block truncate text-sm text-fg/65">{system.detail}</span>
          </span>
          <span className="flex shrink-0 items-center gap-2 text-sm text-fg/80">
            <span className="h-2 w-2 rounded-full bg-[#5fd39a]" />
            {system.state}
          </span>
        </li>
      ))}
    </ul>
  );
}
