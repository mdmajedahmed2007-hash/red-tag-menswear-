"use client";
import Link from "next/link";
import { site, taka } from "@/lib/site";
import { useStore } from "@/lib/store";

export default function Cart() {
  const { cart, remove, setQty, subtotal } = useStore();
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 lg:py-16">
      <span className="tag text-xs uppercase">Your picks</span>
      <h1 className="display text-6xl sm:text-8xl mt-4">Cart</h1>
      {cart.length === 0 ? (
        <div className="border-2 border-dashed border-ink/30 py-20 text-center mt-10">
          <p className="display text-4xl">Nothing tagged yet</p>
          <p className="text-mute font-medium mt-2">Sweaters, puffers and jersey sets are waiting.</p>
          <Link href="/shop" className="btn btn-red mt-7">Shop now</Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-8 mt-10">
          <div className="lg:col-span-8 grid gap-4 content-start">
            {cart.map((x, i) => (
              <div key={i} className="flex gap-4 border border-line bg-white/70 p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={x.img} alt={x.name} className="w-20 h-24 sm:w-24 sm:h-28 object-cover bg-cream" />
                <div className="flex-1 min-w-0">
                  <Link href={`/product/${x.slug}`} className="font-extrabold leading-snug hover:text-red">{x.name}</Link>
                  <p className="text-xs text-mute font-bold mt-1">Size {x.size}{x.customName ? ` · “${x.customName}”` : ""}{x.customNumber ? ` #${x.customNumber}` : ""}</p>
                  <div className="flex flex-wrap items-center gap-3 mt-3">
                    <span className="flex items-center border-2 border-ink">
                      <button className="w-8 h-8 font-extrabold" onClick={() => setQty(i, x.qty - 1)}>−</button>
                      <span className="w-7 text-center font-extrabold">{x.qty}</span>
                      <button className="w-8 h-8 font-extrabold" onClick={() => setQty(i, x.qty + 1)}>+</button>
                    </span>
                    <button className="text-xs font-extrabold uppercase tracking-widest text-mute hover:text-red" onClick={() => remove(i)}>Remove</button>
                    <span className="ml-auto font-extrabold">{taka(x.price * x.qty)} <span className="text-[10px] uppercase tracking-widest text-mute">Demo</span></span>
                  </div>
                </div>
              </div>
            ))}
            <Link href="/shop" className="text-sm font-extrabold uppercase tracking-widest hover:text-red">← Continue shopping</Link>
          </div>
          <aside className="lg:col-span-4">
            <div className="border-2 border-ink bg-cream/70 p-6 sticky top-36">
              <h2 className="display text-3xl">Summary</h2>
              <div className="grid gap-2.5 mt-5 text-sm font-bold">
                <p className="flex justify-between"><span>Subtotal</span><span>{taka(subtotal)}</span></p>
                <p className="flex justify-between text-mute"><span>Demo delivery</span><span>{taka(site.demoDelivery)}</span></p>
                <p className="flex justify-between text-lg border-t-2 border-ink pt-3"><span>Total</span><span className="text-red">{taka(subtotal + site.demoDelivery)}</span></p>
              </div>
              <p className="text-xs text-mute font-medium mt-3">Demo prices and demo delivery. Real prices are fixed on the tag in store.</p>
              <Link href="/checkout" className="btn btn-red w-full mt-5">Checkout</Link>
              <a href={site.whatsapp} target="_blank" rel="noreferrer" className="btn btn-ghost w-full mt-3">Order via WhatsApp</a>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}
