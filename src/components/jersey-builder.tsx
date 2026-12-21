"use client";
import Link from "next/link";
import { useState } from "react";
import { products } from "@/lib/site";

const designs = products.filter(p => p.custom);
export default function JerseyBuilder() {
  const [sel, setSel] = useState(designs[0]);
  const [name, setName] = useState("YOUR NAME");
  const [num, setNum] = useState("23");
  const [team, setTeam] = useState("");
  return (
    <div className="grid lg:grid-cols-2 gap-8 items-center">
      <div className="relative bg-coal border border-paper/10 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={sel.img} alt={sel.name} className="w-full aspect-[6/5] object-cover opacity-95" />
        <div className="absolute left-4 bottom-4 bg-ink/90 text-paper px-4 py-3 border-l-4 border-red">
          <p className="text-[10px] font-extrabold uppercase tracking-[.25em] text-red-bright">Your print preview</p>
          <p className="display text-3xl leading-none mt-1">{(name || "YOUR NAME").toUpperCase()} <span className="text-red-bright">#{num || "23"}</span></p>
          {team && <p className="text-xs font-bold uppercase tracking-widest text-paper/70 mt-1">{team}</p>}
        </div>
        <span className="absolute top-4 right-4 tag text-xs uppercase">Custom print</span>
      </div>
      <div>
        <p className="text-xs font-extrabold uppercase tracking-[.3em] text-red-bright">Custom Jersey Studio</p>
        <h2 className="display text-5xl sm:text-6xl mt-3">Not just a jersey.<br />It&apos;s your <span className="text-red-bright">identity.</span></h2>
        <p className="text-paper/70 mt-4 max-w-lg">Football &amp; cricket sets with your name, your number, your colours. One piece for yourself or a full set for the whole team — designed for you, made to represent you.</p>
        <div className="flex gap-2 mt-6 flex-wrap">
          {designs.map(d => (
            <button key={d.slug} onClick={() => setSel(d)} aria-label={d.name}
              className={`w-11 h-11 border-2 grid place-items-center transition ${sel.slug === d.slug ? "border-red scale-110" : "border-paper/30 hover:border-paper"}`}
              style={{ background: d.colourHex }}><span className="text-white text-xs font-extrabold drop-shadow">{sel.slug === d.slug ? "✓" : ""}</span></button>
          ))}
        </div>
        <div className="grid sm:grid-cols-3 gap-3 mt-5">
          <label className="grid gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-paper/60">Name on back
            <input value={name} onChange={e => setName(e.target.value.slice(0, 14))} className="bg-smoke border border-paper/25 px-3 py-3 text-paper font-bold w-full min-w-0 uppercase" placeholder="YOUR NAME" /></label>
          <label className="grid gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-paper/60">Number
            <input value={num} onChange={e => setNum(e.target.value.replace(/\D/g, "").slice(0, 2))} inputMode="numeric" className="bg-smoke border border-paper/25 px-3 py-3 text-paper font-bold w-full min-w-0" placeholder="23" /></label>
          <label className="grid gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-paper/60">Team (optional)
            <input value={team} onChange={e => setTeam(e.target.value.slice(0, 24))} className="bg-smoke border border-paper/25 px-3 py-3 text-paper font-bold w-full min-w-0" placeholder="Team name" /></label>
        </div>
        <div className="flex flex-wrap gap-3 mt-6">
          <Link href={`/product/${sel.slug}`} className="btn btn-red">Order this design</Link>
          <Link href="/collections/custom-jerseys" className="btn btn-ghost-paper">All jersey sets</Link>
        </div>
        <p className="text-xs text-paper/45 mt-4">Preview is a demo visual. Final print is confirmed with the shop before production.</p>
      </div>
    </div>
  );
}
