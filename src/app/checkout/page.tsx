"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { site, taka } from "@/lib/site";
import { useStore, saveOrder, nextRef } from "@/lib/store";

const field = "w-full border-2 border-ink/25 bg-white px-4 py-3.5 font-bold placeholder:font-medium placeholder:text-mute";
const label = "grid gap-1.5 text-[11px] font-extrabold uppercase tracking-[.2em] text-mute";
export default function Checkout() {
  const { cart, subtotal, clear } = useStore();
  const router = useRouter();
  const [f, setF] = useState({ name: "", phone: "", address: "", area: "Sylhet City", note: "" });
  const [err, setErr] = useState("");
  const set = (k: string) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (f.name.trim().length < 3) return setErr("Please write your full name.");
    if (!/^01[3-9]\d{8}$/.test(f.phone.replace(/[\s-]/g, ""))) return setErr("Please write a valid Bangladeshi mobile number (01XXXXXXXXX).");
    if (f.address.trim().length < 8) return setErr("Please write your full delivery address.");
    const ref = nextRef();
    saveOrder({ ref, items: cart, subtotal, delivery: site.demoDelivery, total: subtotal + site.demoDelivery, customer: f, placedAt: new Date().toISOString() });
    clear(); router.push("/order-success");
  };
  if (cart.length === 0) return (
    <section className="mx-auto max-w-3xl px-4 py-20 text-center">
      <p className="display text-5xl">Cart is empty</p>
      <p className="text-mute font-medium mt-3">Add a sweater, puffer or jersey set first.</p>
      <Link href="/shop" className="btn btn-red mt-7">Shop now</Link>
    </section>
  );
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 lg:py-16">
      <span className="tag text-xs uppercase">Almost tagged</span>
      <h1 className="display text-6xl sm:text-8xl mt-4">Checkout</h1>
      <div className="mt-6 border-2 border-red bg-red/5 px-5 py-4 text-sm font-bold max-w-3xl">
        Demo checkout: this order is saved only in your browser and does <span className="text-red">not</span> reach the shop. To order for real, message RED TAG on WhatsApp at {site.phoneDisplay}.
      </div>
      <form onSubmit={submit} className="grid lg:grid-cols-12 gap-8 mt-10" noValidate>
        <div className="lg:col-span-7 grid gap-5 content-start">
          <div className="grid sm:grid-cols-2 gap-5">
            <label className={label}>Full name<input className={field} value={f.name} onChange={set("name")} placeholder="Your name" autoComplete="name" /></label>
            <label className={label}>Mobile number<input className={field} value={f.phone} onChange={set("phone")} placeholder="01XXXXXXXXX" inputMode="tel" autoComplete="tel" /></label>
          </div>
          <label className={label}>Delivery address<textarea className={field} rows={3} value={f.address} onChange={set("address")} placeholder="House / road / area / district" autoComplete="street-address" /></label>
          <div className="grid sm:grid-cols-2 gap-5">
            <label className={label}>Area
              <select className={field} value={f.area} onChange={set("area")}>
                <option>Sylhet City</option><option>Inside Sylhet District</option><option>Outside Sylhet</option><option>Showroom pickup — Zindabazar</option>
              </select></label>
            <label className={label}>Note (optional)<input className={field} value={f.note} onChange={set("note")} placeholder="Anything we should know?" /></label>
          </div>
          {err && <p className="text-sm font-extrabold text-red border-2 border-red bg-red/5 px-4 py-3">{err}</p>}
          <button type="submit" className="btn btn-red w-full sm:w-auto">Place demo order — {taka(subtotal + site.demoDelivery)}</button>
          <p className="text-xs text-mute font-medium">Payment and delivery terms are confirmed by the shop on WhatsApp for real orders. Nothing is charged here.</p>
        </div>
        <aside className="lg:col-span-5">
          <div className="border-2 border-ink bg-cream/70 p-6 sticky top-36">
            <h2 className="display text-3xl">Your order</h2>
            <div className="grid gap-4 mt-5">
              {cart.map((x, i) => (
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
            <div className="grid gap-2.5 mt-6 pt-5 border-t-2 border-ink text-sm font-bold">
              <p className="flex justify-between"><span>Subtotal</span><span>{taka(subtotal)}</span></p>
              <p className="flex justify-between text-mute"><span>Demo delivery</span><span>{taka(site.demoDelivery)}</span></p>
              <p className="flex justify-between text-lg"><span>Total</span><span className="text-red">{taka(subtotal + site.demoDelivery)}</span></p>
              <p className="text-[10px] uppercase tracking-widest text-mute">All prices are demo prices</p>
            </div>
          </div>
        </aside>
      </form>
    </section>
  );
}
