/** Sample screens for the store and IT services. The shop and its orders are made up. */

const ORDER = [
  { name: "Pandesal, 12 pieces", price: "₱60" },
  { name: "Ensaymada, 2 pieces", price: "₱90" },
];

export function CheckoutPreview() {
  return (
    <div aria-hidden className="card-cobalt rounded-xl p-5 sm:p-6">
      <div className="flex items-baseline justify-between gap-4">
        <span className="text-lg font-bold">Your order</span>
        <span className="text-sm text-fg/65">Pickup at 4:00 PM</span>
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
          <dd className="tabular-nums">₱150</dd>
        </div>
      </dl>
      <div className="mt-5 grid grid-cols-3 gap-2 text-center text-sm">
        <span className="rounded-md border border-accent py-2.5 font-medium">E-wallet</span>
        <span className="rounded-md border border-fg/20 py-2.5 text-fg/75">Card</span>
        <span className="rounded-md border border-fg/20 py-2.5 text-fg/75">Cash</span>
      </div>
      <p className="mt-3 rounded-md bg-accent py-3 text-center font-semibold text-on-accent">Pay ₱150</p>
    </div>
  );
}

const SYSTEMS = [
  { name: "Web address", detail: "yourbusiness.ph", state: "Connected" },
  { name: "Business email", detail: "hello@yourbusiness.ph", state: "Receiving" },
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
