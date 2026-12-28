import { openItems, showSums, sumUp, type DueItem, type Sums } from "@/data/clients";
import { away, daysTo, markPaid, showDate, today } from "./helpers";
import type { Admin, AdminData } from "./useAdmin";

const SHOWN = 12;

export function finishItem(admin: Admin, item: DueItem) {
  const client = admin.data?.clients.find((c) => c.id === item.client.id);
  if (!client) return;
  if (item.type === "payment") {
    const monthly = client.payments.find((p) => p.id === item.itemId)?.monthly;
    return admin.saveClient(client.id, markPaid(client, item.itemId), monthly ? "Paid. Next month is added." : "Marked as paid");
  }
  if (item.type === "project") return admin.saveClient(client.id, { ...client, stage: "Finished" }, "Marked as finished");
  const tasks = client.tasks.map((t) => (t.id === item.itemId ? { ...t, done: true } : t));
  return admin.saveClient(client.id, { ...client, tasks }, "Done");
}

const BUTTON = { payment: "Mark paid", project: "Mark finished", task: "Mark done" };

/** The bar only compares sizes, so dollars are brought roughly in line with pesos. */
const size = (sums: Sums) => (sums.PHP ?? 0) + (sums.USD ?? 0) * 50;

export function Today({ admin, data, onAdd }: { admin: Admin; data: AdminData; onAdd: () => void }) {
  const now = today();
  const open = openItems(data.clients);
  const owed = open.filter((item) => item.type === "payment");
  const paidThisMonth = data.clients.flatMap((c) =>
    c.payments.filter((p) => p.paid.startsWith(now.slice(0, 7))).map((p) => ({ amount: p.amount, cur: c.cur }))
  );
  const isLate = (item: DueItem) => item.due !== "" && item.due < now;
  const isSoon = (item: DueItem) => item.due >= now && daysTo(item.due) <= 30;
  const parts = [
    { label: "Late", tone: "late", sums: sumUp(owed.filter(isLate)) },
    { label: "Next 30 days", tone: "soon", sums: sumUp(owed.filter(isSoon)) },
    { label: "Later", tone: "later", sums: sumUp(owed.filter((i) => !isLate(i) && !isSoon(i))) },
  ];
  const dated = open.filter((item) => item.due);
  const fresh = data.inquiries.filter((i) => i.status === "new");

  return (
    <>
      {data.clients.length === 0 ? (
        <div className="empty">
          <h1>Ready for your first client</h1>
          <p>Pick what they are buying and the price, payments and due date fill themselves in. Change anything to match your quote.</p>
          <button className="main" onClick={onAdd}>
            Add your first client
          </button>
        </div>
      ) : (
        <section className="total">
          <h1>Still to collect</h1>
          <strong>{showSums(sumUp(owed))}</strong>
          <div className="bar" aria-hidden>
            {parts
              .filter((p) => size(p.sums) > 0)
              .map((p) => (
                <i key={p.label} className={`fill-${p.tone}`} style={{ flex: size(p.sums) }} />
              ))}
          </div>
          <dl className="figures">
            {parts.map((p) => (
              <div key={p.label}>
                <dt>
                  <i className={`fill-${p.tone}`} />
                  {p.label}
                </dt>
                <dd>{showSums(p.sums)}</dd>
              </div>
            ))}
            <div>
              <dt>Collected this month</dt>
              <dd>{showSums(sumUp(paidThisMonth))}</dd>
            </div>
          </dl>
        </section>
      )}

      {fresh.length > 0 && (
        <section>
          <h2>New inquiries</h2>
          <ul>
            {fresh.slice(0, 5).map((i) => (
              <li key={i.id}>
                <a className="line" href={`#inquiries/${i.id}`}>
                  <b>{i.name}</b>
                  <span className="soft clip">{i.message}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {data.clients.length > 0 && (
        <section>
          <h2>Due next</h2>
          <ul>
            {dated.slice(0, SHOWN).map((item) => (
              <li key={`${item.client.id}-${item.type}-${item.itemId}`} className={`due ${isLate(item) ? "is-late" : ""}`}>
                <span className="when">
                  {showDate(item.due)}
                  <small>{away(item.due)}</small>
                </span>
                <a className="what" href={`#clients/${item.client.id}`}>
                  {item.client.name}
                  <small>{item.what}</small>
                </a>
                <span className="amount">{item.amount > 0 && showSums({ [item.cur]: item.amount })}</span>
                <button onClick={() => finishItem(admin, item)}>
                  {BUTTON[item.type]}
                  <span className="sr-only">
                    {" "}
                    for {item.client.name}, {item.what}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          {dated.length === 0 && <p className="soft">Nothing is due. Dates you add to a client show up here.</p>}
          {dated.length > SHOWN && <p className="soft">And {dated.length - SHOWN} more after these.</p>}
        </section>
      )}
    </>
  );
}
