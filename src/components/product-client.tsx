"use client";
import Link from "next/link";
import { useState } from "react";
import { Product, site, taka } from "@/lib/site";
import { useStore } from "@/lib/store";
import { PriceTag } from "./ui";

export default function ProductClient({ p }: { p: Product }) {
  const { add, wishlist, toggleWish } = useStore();
  const [size, setSize] = useState("L");
  const [qty, setQty] = useState(1);
  const [name, setName] = useState("");
  const [num, setNum] = useState("");
  const [err, setErr] = useState("");
  const wished = wishlist.includes(p.slug);
  const buy = () => {
    if (p.custom && name.trim() && !num.trim()) { setErr("Add a jersey number too — or leave both blank for a plain set."); return; }
    if (p.custom && num.trim() && !name.trim()) { setErr("Add the name for the back — or leave both blank for a plain set."); return; }
    setErr(""); add(p, size, qty, name.trim() || undefined, num.trim() || undefined);
  };
  return (
    <div>
      <div className="flex items-start justify-between gap-4">
        <PriceTag p={p} big />
        <button onClick={() => toggleWish(p.slug)} className={`w-11 h-11 shrink-0 grid place-items-center border-2 transition ${wished ? "bg-red border-red text-white" : "border-ink hover:bg-ink hover:text-paper"}`} aria-label="Wishlist">{wished ? "♥" : "♡"}</button>
      </div>
      <div className="mt-7">
        <p className="text-xs font-extrabold uppercase tracking-[.25em] mb-3">Size <span className="text-mute normal-case tracking-normal font-bold">— demo sizes, confirm in store</span></p>
        <div className="grid grid-cols-4 gap-2 max-w-sm">
          {["M", "L", "XL", "XXL"].map(s => (
            <button key={s} onClick={() => setSize(s)} className={`py-3 border-2 font-extrabold transition ${size === s ? "bg-ink text-paper border-ink" : "border-ink/30 hover:border-ink"}`}>{s}</button>
          ))}
        </div>
      </div>
      {p.custom && (
        <div className="mt-7 border-2 border-dashed border-red/60 bg-red/5 p-5">
          <p className="text-xs font-extrabold uppercase tracking-[.25em] text-red">Custom print — your identity</p>
          <div className="grid grid-cols-3 gap-3 mt-4">
            <label className="col-span-2 grid gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-mute">Name on back
              <input value={name} onChange={e => setName(e.target.value.slice(0, 14))} placeholder="e.g. RAHIM" className="border-2 border-ink/25 bg-white px-3 py-3 font-bold w-full min-w-0 uppercase text-ink" /></label>
            <label className="grid gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-mute">Number
              <input value={num} onChange={e => setNum(e.target.value.replace(/\D/g, "").slice(0, 2))} inputMode="numeric" placeholder="23" className="border-2 border-ink/25 bg-white px-3 py-3 font-bold w-full min-w-0 text-ink" /></label>
          </div>
          {(name || num) && <p className="display text-2xl mt-4">{(name || "YOUR NAME").toUpperCase()} <span className="text-red">#{num || "—"}</span></p>}
          <p className="text-xs text-mute font-medium mt-2">Leave both blank for a plain set. Team orders: message the shop with the full squad list.</p>
        </div>
      )}
      {err && <p className="mt-4 text-sm font-bold text-red">{err}</p>}
      <div className="flex flex-wrap items-stretch gap-3 mt-7">
        <div className="flex items-center border-2 border-ink">
          <button className="w-11 h-full font-extrabold text-lg" onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Less">−</button>
          <span className="w-8 text-center font-extrabold">{qty}</span>
          <button className="w-11 h-full font-extrabold text-lg" onClick={() => setQty(Math.min(20, qty + 1))} aria-label="More">+</button>
        </div>
        <button onClick={buy} className="btn btn-red flex-1 min-w-[180px]">Add to cart — {taka(p.price * qty)}</button>
      </div>
      <div className="flex flex-wrap gap-3 mt-3">
        <a href={`${site.whatsapp}?text=${encodeURIComponent("Assalamu alaikum, I want to ask about: " + p.name)}`} target="_blank" rel="noreferrer" className="btn btn-ghost flex-1 min-w-[160px]">Ask on WhatsApp</a>
        <Link href="/checkout" className="btn btn-ink flex-1 min-w-[160px]">Go to checkout</Link>
      </div>
      <ul className="mt-8 grid gap-2.5 text-sm font-medium text-ink/70">
        {p.details.map(d => <li key={d} className="flex gap-2.5"><span className="text-red font-extrabold">✦</span>{d}</li>)}
        <li className="flex gap-2.5"><span className="text-red font-extrabold">✦</span>Fixed price in the Zindabazar showroom</li>
      </ul>
      {/* sticky mobile buy bar */}
      <div className="lg:hidden fixed bottom-[57px] inset-x-0 z-40 bg-paper/95 backdrop-blur border-t-2 border-ink px-4 py-2.5 flex items-center gap-3">
        <span className="min-w-0"><span className="block font-extrabold text-sm truncate">{p.name}</span><span className="text-xs font-bold text-red">{taka(p.price)} <span className="text-mute">Demo · {size}</span></span></span>
        <button onClick={buy} className="btn btn-red !py-3 ml-auto shrink-0">Add to cart</button>
      </div>
    </div>
  );
}
