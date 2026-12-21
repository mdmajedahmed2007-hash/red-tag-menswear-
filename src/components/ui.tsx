"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, ReactNode } from "react";
import { site, products, taka, Product, categories } from "@/lib/site";
import { useStore } from "@/lib/store";

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const t = setTimeout(() => el.classList.add("in"), 1600);
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); } }), { threshold: 0.12 });
    io.observe(el); return () => { io.disconnect(); clearTimeout(t); };
  }, []);
  return <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}
export const Logo = ({ light = false }: { light?: boolean }) => (
  <Link href="/" className="flex items-center gap-2 shrink-0" aria-label="RED TAG Menswear home">
    <span className="tag !py-1.5 !pr-3"><span className="display text-lg tracking-wide">RED&nbsp;TAG</span></span>
    <span className={`hidden sm:block text-[10px] font-extrabold uppercase tracking-[.28em] leading-tight ${light ? "text-paper/80" : "text-ink/70"}`}>Menswear<br />Sylhet</span>
  </Link>
);
export function Header() {
  const { count, wishlist, setDrawer } = useStore();
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const links = [["Shop", "/shop"], ["Sweaters", "/collections/sweaters"], ["Puffers", "/collections/puffer-jackets"], ["Custom Jerseys", "/collections/custom-jerseys"], ["About", "/about"], ["Contact", "/contact"]] as const;
  return (
    <header className="sticky top-0 z-40">
      <div className="bg-ink text-paper text-[11px] sm:text-xs font-bold uppercase tracking-[.18em]">
        <div className="mx-auto max-w-7xl px-4 py-2 flex items-center justify-center sm:justify-between gap-4">
          <span>Fixed Price Store — East Zindabazar, Sylhet</span>
          <span className="hidden sm:flex items-center gap-4"><span className="text-red-bright">Custom jerseys: name + number</span><a href={site.phoneHref} className="hover:text-red-bright">{site.phoneDisplay}</a></span>
        </div>
      </div>
      <div className="bg-paper/90 backdrop-blur-md border-b-2 border-ink">
        <div className="mx-auto max-w-7xl px-4 h-16 flex items-center justify-between gap-4">
          <button className="lg:hidden text-2xl leading-none" onClick={() => setOpen(!open)} aria-label="Menu">☰</button>
          <Logo />
          <nav className="hidden lg:flex items-center gap-7 text-[13px] font-extrabold uppercase tracking-[.14em]">
            {links.map(([n, h]) => <Link key={h} href={h} className={`hover:text-red ${path === h ? "text-red" : ""}`}>{n}</Link>)}
          </nav>
          <div className="flex items-center gap-2 sm:gap-3">
            <Link href="/shop?wish=1" className="relative w-10 h-10 grid place-items-center border-2 border-ink hover:bg-ink hover:text-paper transition" aria-label="Wishlist">
              <span className="text-base">♡</span>{wishlist.length > 0 && <span className="absolute -top-2 -right-2 bg-red text-white text-[10px] font-extrabold w-5 h-5 grid place-items-center rounded-full">{wishlist.length}</span>}
            </Link>
            <button onClick={() => setDrawer(true)} className="relative h-10 px-3 sm:px-4 bg-ink text-paper font-extrabold uppercase text-xs tracking-widest hover:bg-red transition" aria-label="Open cart">
              Cart{count > 0 && <span className="absolute -top-2 -right-2 bg-red text-white text-[10px] w-5 h-5 grid place-items-center rounded-full border-2 border-paper">{count}</span>}
            </button>
          </div>
        </div>
        {open && <nav className="lg:hidden border-t border-line px-4 py-3 grid gap-1 text-sm font-extrabold uppercase tracking-widest">
          {links.map(([n, h]) => <Link key={h} href={h} onClick={() => setOpen(false)} className="py-2 border-b border-line/70 last:border-0">{n}</Link>)}
          <Link href="/track-order" onClick={() => setOpen(false)} className="py-2">Track Order</Link>
        </nav>}
      </div>
    </header>
  );
}
export function CartDrawer() {
  const { cart, drawer, setDrawer, remove, setQty, subtotal } = useStore();
  if (!drawer) return null;
  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-ink/60 backdrop-blur-sm" onClick={() => setDrawer(false)} />
      <aside className="absolute right-0 top-0 h-full w-[92%] max-w-md bg-paper flex flex-col shadow-2xl">
        <div className="flex items-center justify-between px-5 py-4 border-b-2 border-ink">
          <h3 className="display text-2xl">Your Cart</h3>
          <button onClick={() => setDrawer(false)} className="w-9 h-9 border-2 border-ink hover:bg-red hover:text-white hover:border-red" aria-label="Close cart">✕</button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4 grid gap-4 content-start">
          {cart.length === 0 && <div className="text-center py-14"><p className="display text-3xl mb-2">Cart is empty</p><p className="text-mute text-sm mb-6">Fixed prices. No games. Pick something warm.</p><Link href="/shop" onClick={() => setDrawer(false)} className="btn btn-red">Shop now</Link></div>}
          {cart.map((x, i) => (
            <div key={i} className="flex gap-3 border border-line bg-white/60 p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={x.img} alt={x.name} className="w-16 h-20 object-cover bg-cream" />
              <div className="flex-1 min-w-0">
                <p className="font-extrabold text-sm leading-snug">{x.name}</p>
                <p className="text-xs text-mute mt-0.5">Size {x.size}{x.customName ? ` · “${x.customName}”` : ""}{x.customNumber ? ` #${x.customNumber}` : ""}</p>
                <p className="text-xs mt-1"><span className="font-extrabold text-red">{taka(x.price)}</span> <span className="text-mute">Demo price</span></p>
                <div className="flex items-center gap-2 mt-2">
                  <button className="w-7 h-7 border border-ink" onClick={() => setQty(i, x.qty - 1)}>−</button>
                  <span className="font-extrabold w-5 text-center">{x.qty}</span>
                  <button className="w-7 h-7 border border-ink" onClick={() => setQty(i, x.qty + 1)}>+</button>
                  <button className="ml-auto text-xs font-bold uppercase text-mute hover:text-red" onClick={() => remove(i)}>Remove</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {cart.length > 0 && <div className="border-t-2 border-ink px-5 py-4 grid gap-3 bg-cream/60">
          <div className="flex justify-between font-extrabold"><span>Subtotal</span><span>{taka(subtotal)} <span className="text-xs text-mute font-bold">Demo</span></span></div>
          <Link href="/checkout" onClick={() => setDrawer(false)} className="btn btn-red w-full">Checkout</Link>
          <Link href="/cart" onClick={() => setDrawer(false)} className="text-center text-xs font-extrabold uppercase tracking-widest hover:text-red">View full cart</Link>
        </div>}
      </aside>
    </div>
  );
}
export function MobileNav() {
  const { count, setDrawer } = useStore(); const path = usePathname();
  const item = "flex flex-col items-center gap-0.5 py-2 text-[10px] font-extrabold uppercase tracking-widest";
  return (
    <nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-ink text-paper border-t-2 border-red grid grid-cols-4">
      <Link href="/" className={`${item} ${path === "/" ? "text-red-bright" : ""}`}><span className="text-base">⌂</span>Home</Link>
      <Link href="/shop" className={`${item} ${path === "/shop" ? "text-red-bright" : ""}`}><span className="text-base">▦</span>Shop</Link>
      <button onClick={() => setDrawer(true)} className={`${item} relative`}><span className="text-base">🛒</span>Cart{count > 0 && <span className="absolute top-1 right-[22%] bg-red text-white text-[9px] w-4 h-4 grid place-items-center rounded-full">{count}</span>}</button>
      <a href={site.whatsapp} target="_blank" rel="noreferrer" className={item}><span className="text-base">✆</span>WhatsApp</a>
    </nav>
  );
}
export function PriceTag({ p, big = false }: { p: Product; big?: boolean }) {
  return <span className="inline-flex items-center gap-2 flex-wrap">
    <span className={`tag ${big ? "text-xl !py-2" : "text-sm"}`}>{taka(p.price)}</span>
    {p.compareAt && <span className="text-mute line-through font-bold text-sm">{taka(p.compareAt)}</span>}
    <span className="text-[10px] font-extrabold uppercase tracking-widest text-mute">Demo price</span>
  </span>;
}
export function ProductCard({ p, delay = 0 }: { p: Product; delay?: number }) {
  const { add, wishlist, toggleWish } = useStore();
  const [quick, setQuick] = useState(false);
  const wished = wishlist.includes(p.slug);
  return (
    <Reveal delay={delay}>
      <article className="group bg-white/70 border border-line hover:border-ink transition-colors h-full flex flex-col">
        <div className="relative overflow-hidden bg-cream">
          <Link href={`/product/${p.slug}`} aria-label={p.name}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.img} alt={p.name} loading="lazy" className={`card-img w-full object-cover ${p.category === "custom-jerseys" ? "aspect-[6/5]" : "aspect-[4/5]"} ${p.small ? "max-h-[420px] mx-auto" : ""}`} />
          </Link>
          {p.badge && <span className="absolute top-3 left-0 tag text-[11px] uppercase">{p.badge}</span>}
          <button onClick={() => toggleWish(p.slug)} aria-label="Wishlist" className={`absolute top-3 right-3 w-9 h-9 grid place-items-center border-2 transition ${wished ? "bg-red border-red text-white" : "bg-paper/90 border-ink hover:bg-ink hover:text-paper"}`}>{wished ? "♥" : "♡"}</button>
          {quick ? (
            <div className="absolute inset-x-0 bottom-0 bg-ink/95 text-paper p-3">
              <p className="text-[10px] font-extrabold uppercase tracking-widest mb-2">Pick a size{p.custom ? " — customise on product page" : ""}</p>
              <div className="grid grid-cols-4 gap-2">{["M", "L", "XL", "XXL"].map(s =>
                <button key={s} onClick={() => { add(p, s); setQuick(false); }} className="border border-paper/50 py-2 font-extrabold text-sm hover:bg-red hover:border-red">{s}</button>)}</div>
            </div>
          ) : (
            <button onClick={() => setQuick(true)} className="absolute inset-x-0 bottom-0 bg-ink text-paper py-3 text-xs font-extrabold uppercase tracking-[.2em] translate-y-full group-hover:translate-y-0 focus:translate-y-0 transition-transform max-lg:translate-y-0 max-lg:py-2.5">Quick add +</button>
          )}
        </div>
        <div className="p-4 flex flex-col gap-1.5 flex-1">
          <p className="text-[10px] font-extrabold uppercase tracking-[.22em] text-red">{categories.find(c => c.slug === p.category)?.name}</p>
          <Link href={`/product/${p.slug}`} className="font-extrabold leading-snug hover:text-red">{p.name}</Link>
          <p className="text-xs text-mute flex items-center gap-1.5"><span className="w-3 h-3 rounded-full border border-ink/30 inline-block" style={{ background: p.colourHex }} />{p.colour}</p>
          <div className="mt-auto pt-2"><PriceTag p={p} /></div>
        </div>
      </article>
    </Reveal>
  );
}
export function Marquee({ dark = true, items }: { dark?: boolean; items: string[] }) {
  const row = [...items, ...items];
  return <div className={`marquee py-3 border-y-2 ${dark ? "bg-ink text-paper border-ink" : "bg-red text-white border-red"}`} aria-hidden>
    {[0, 1].map(k => <div key={k} className="marquee-track">{row.map((t, i) =>
      <span key={i} className="display text-xl sm:text-2xl flex items-center gap-10">{t}<span className={dark ? "text-red-bright" : "text-ink"}>✦</span></span>)}</div>)}
  </div>;
}
export function Footer() {
  return (
    <footer className="bg-ink text-paper mt-0">
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-28 lg:pb-10">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <Logo light />
            <p className="display text-4xl sm:text-5xl mt-6 leading-[.95]">Quality you can feel.<br /><span className="text-red-bright">Confidence you can wear.</span></p>
            <p className="text-paper/60 text-sm mt-4 max-w-sm">{site.tagline}. Sweaters, puffers, hoodies, denim and custom jersey sets — at a fixed price, in the heart of Zindabazar.</p>
          </div>
          <div className="md:col-span-2">
            <h4 className="text-xs font-extrabold uppercase tracking-[.25em] text-red-bright mb-4">Shop</h4>
            <ul className="grid gap-2.5 text-sm font-bold">
              <li><Link className="hover:text-red-bright" href="/shop">All Products</Link></li>
              {categories.map(c => <li key={c.slug}><Link className="hover:text-red-bright" href={`/collections/${c.slug}`}>{c.name}</Link></li>)}
              <li><Link className="hover:text-red-bright" href="/track-order">Track Order</Link></li>
            </ul>
          </div>
          <div className="md:col-span-2">
            <h4 className="text-xs font-extrabold uppercase tracking-[.25em] text-red-bright mb-4">Help</h4>
            <ul className="grid gap-2.5 text-sm font-bold">
              <li><Link className="hover:text-red-bright" href="/about">About Us</Link></li>
              <li><Link className="hover:text-red-bright" href="/contact">Contact</Link></li>
              <li><Link className="hover:text-red-bright" href="/policies/delivery">Delivery</Link></li>
              <li><Link className="hover:text-red-bright" href="/policies/returns">Returns</Link></li>
              <li><Link className="hover:text-red-bright" href="/policies/privacy">Privacy</Link></li>
            </ul>
          </div>
          <div className="md:col-span-3">
            <h4 className="text-xs font-extrabold uppercase tracking-[.25em] text-red-bright mb-4">Showroom</h4>
            <p className="text-sm text-paper/80 leading-relaxed">{site.address}<br />{site.hours}<br />{site.hoursNote}</p>
            <div className="flex flex-wrap gap-2 mt-4">
              <a href={site.whatsapp} target="_blank" rel="noreferrer" className="btn btn-red !py-2.5 !px-4">WhatsApp</a>
              <a href={site.phoneHref} className="btn btn-ghost-paper !py-2.5 !px-4">Call</a>
            </div>
            <p className="text-xs text-paper/50 mt-4 flex gap-4 font-bold uppercase tracking-widest">
              <a className="hover:text-red-bright" href={site.facebook} target="_blank" rel="noreferrer">Facebook</a>
              <a className="hover:text-red-bright" href={site.instagram} target="_blank" rel="noreferrer">Instagram</a>
              <a className="hover:text-red-bright" href={site.tiktok} target="_blank" rel="noreferrer">TikTok</a>
            </p>
          </div>
        </div>
        <div className="border-t border-paper/15 mt-12 pt-6 flex flex-col sm:flex-row justify-between gap-3 text-xs text-paper/50 font-bold">
          <span>© 2026 RED TAG Menswear, Sylhet. Demo website — prices shown are demo prices.</span>
          <span>{site.email}</span>
        </div>
      </div>
    </footer>
  );
}
export const featured = () => products.filter(p => p.badge);
