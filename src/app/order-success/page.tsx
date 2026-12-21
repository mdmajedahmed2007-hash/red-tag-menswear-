"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { site, taka } from "@/lib/site";
import { Order, getLastOrder } from "@/lib/store";

export default function Success() {
  const [o, setO] = useState<Order | null>(null);
  const [done, setDone] = useState(false);
  useEffect(() => { setO(getLastOrder()); setDone(true); }, []);
  if (!done) return <section className="mx-auto max-w-3xl px-4 py-24 text-center"><p className="display text-4xl">Loading…</p></section>;
  if (!o) return (
    <section className="mx-auto max-w-3xl px-4 py-20 text-center">
      <p className="display text-5xl">No demo order yet</p>
      <p className="text-mute font-medium mt-3">Place a demo order and it will appear here.</p>
      <Link href="/shop" className="btn btn-red mt-7">Shop now</Link>
    </section>
  );
  return (
    <section className="mx-auto max-w-4xl px-4 py-14 lg:py-20">
      <div className="text-center">
        <span className="inline-grid place-items-center w-20 h-20 rounded-full bg-red text-white text-4xl font-extrabold shadow-[8px_8px_0_#111113]">✓</span>
        <h1 className="display text-6xl sm:text-7xl mt-7">Order tagged!</h1>
        <p className="mt-3 font-bold text-ink/70">Demo order reference</p>
        <p className="display text-4xl text-red mt-1">{o.ref}</p>
      </div>
      <div className="mt-8 border-2 border-red bg-red/5 px-5 py-4 text-sm font-bold text-center">
        This is a demo order saved only in your browser — it has not reached the shop. For a real order, WhatsApp RED TAG at {site.phoneDisplay} with your picks.
      </div>
      <div className="border-2 border-ink bg-white/70 mt-8">
        <div className="grid gap-4 p-6">
          {o.items.map((x, i) => (
            <div key={i} className="flex gap-3 items-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={x.img} alt="" className="w-12 h-14 object-cover bg-cream" />
              <div className="flex-1 min-w-0 text-sm">
                <p className="font-extrabold leading-snug">{x.name}</p>
                <p className="text-xs text-mute font-bold">Size {x.size} × {x.qty}{x.customName ? ` · “${x.customName}”` : ""}{x.customNumber ? ` #${x.customNumber}` : ""}</p>
              </div>
              <span className="font-extrabold text-sm">{taka(x.price * x.qty)}</span>
            </div>
          ))}
        </div>
        <div className="border-t-2 border-ink px-6 py-5 grid sm:grid-cols-2 gap-6 text-sm">
          <div><p className="text-[10px] font-extrabold uppercase tracking-[.25em] text-red mb-2">Deliver to</p>
            <p className="font-bold">{o.customer.name} · {o.customer.phone}</p>
            <p className="text-ink/65 font-medium mt-1">{o.customer.address} ({o.customer.area})</p></div>
          <div className="grid gap-1.5 font-bold sm:text-right">
            <p>Subtotal {taka(o.subtotal)}</p><p className="text-mute">Demo delivery {taka(o.delivery)}</p>
            <p className="text-lg">Total <span className="text-red">{taka(o.total)}</span> <span className="text-[10px] uppercase tracking-widest text-mute">Demo</span></p>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-3 mt-8">
        <Link href={`/track-order?ref=${o.ref}`} className="btn btn-ink">Track this order</Link>
        <a href={site.whatsapp} target="_blank" rel="noreferrer" className="btn btn-red">WhatsApp the shop</a>
        <Link href="/shop" className="btn btn-ghost">Keep shopping</Link>
      </div>
    </section>
  );
}
