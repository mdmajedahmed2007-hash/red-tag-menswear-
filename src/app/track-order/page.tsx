"use client";
import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { site, taka } from "@/lib/site";
import { Order, getOrders } from "@/lib/store";

function TrackInner() {
  const params = useSearchParams();
  const [ref, setRef] = useState(params.get("ref") || "");
  const [order, setOrder] = useState<Order | null>(null);
  const [searched, setSearched] = useState(false);
  const find = (r: string) => {
    const o = getOrders().find(x => x.ref.toLowerCase() === r.trim().toLowerCase()) || null;
    setOrder(o); setSearched(true);
  };
  useEffect(() => { const r = params.get("ref"); if (r) find(r); /* eslint-disable-next-line */ }, []);
  const steps = ["Order placed (demo)", "Shop confirms on WhatsApp", "Packed & printed if custom", "Out for delivery / pickup", "Delivered"];
  return (
    <section className="mx-auto max-w-4xl px-4 py-14 lg:py-20">
      <span className="tag text-xs uppercase">Where is my tag?</span>
      <h1 className="display text-6xl sm:text-8xl mt-4">Track order</h1>
      <p className="text-ink/65 font-medium mt-3 max-w-xl">Enter your demo order reference (like RT-2026-0001). Demo orders live in this browser only — real orders are tracked with the shop on WhatsApp.</p>
      <form className="flex flex-col sm:flex-row gap-3 mt-8" onSubmit={e => { e.preventDefault(); find(ref); }}>
        <input value={ref} onChange={e => setRef(e.target.value)} placeholder="RT-2026-0001" className="flex-1 border-2 border-ink/30 bg-white px-5 py-4 font-extrabold uppercase tracking-widest" />
        <button className="btn btn-red" type="submit">Track</button>
      </form>
      {searched && !order && (
        <div className="border-2 border-dashed border-ink/30 py-14 text-center mt-10">
          <p className="display text-4xl">No order found</p>
          <p className="text-mute font-medium mt-2">Check the reference, or place a demo order first in this browser.</p>
          <Link href="/shop" className="btn btn-ghost mt-6">Shop now</Link>
        </div>
      )}
      {order && (
        <div className="border-2 border-ink bg-white/70 mt-10">
          <div className="flex flex-wrap justify-between gap-3 px-6 py-5 border-b-2 border-ink bg-cream/70">
            <span className="display text-3xl">{order.ref}</span>
            <span className="tag text-xs uppercase self-center">Demo order</span>
          </div>
          <div className="px-6 py-7 grid gap-0">
            {steps.map((s, i) => (
              <div key={s} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <span className={`w-9 h-9 grid place-items-center rounded-full border-2 font-extrabold text-sm ${i === 0 ? "bg-red border-red text-white" : "border-ink/25 text-mute bg-paper"}`}>{i === 0 ? "✓" : i + 1}</span>
                  {i < steps.length - 1 && <span className={`w-0.5 flex-1 min-h-8 ${i === 0 ? "bg-red" : "bg-line"}`} />}
                </div>
                <div className="pb-7">
                  <p className={`font-extrabold ${i === 0 ? "" : "text-mute"}`}>{s}</p>
                  <p className="text-xs text-mute font-medium mt-0.5">{i === 0 ? new Date(order.placedAt).toLocaleString("en-GB") : "Confirmed by the shop for real orders"}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="border-t border-line px-6 py-5 grid gap-3">
            {order.items.map((x, i) => (
              <p key={i} className="flex justify-between gap-3 text-sm font-bold">
                <span>{x.name} <span className="text-mute">· {x.size} × {x.qty}{x.customName ? ` · “${x.customName}”` : ""}{x.customNumber ? ` #${x.customNumber}` : ""}</span></span>
                <span>{taka(x.price * x.qty)}</span>
              </p>
            ))}
            <p className="flex justify-between border-t-2 border-ink pt-3 font-extrabold"><span>Total (demo)</span><span className="text-red">{taka(order.total)}</span></p>
          </div>
          <div className="px-6 pb-6"><a href={site.whatsapp} target="_blank" rel="noreferrer" className="btn btn-red w-full sm:w-auto">Ask the shop on WhatsApp</a></div>
        </div>
      )}
    </section>
  );
}
export default function Track() { return <Suspense><TrackInner /></Suspense>; }
