import Link from "next/link";
import { site, products, categories, taka } from "@/lib/site";
import { ProductCard, Marquee, Reveal } from "@/components/ui";
import JerseyBuilder from "@/components/jersey-builder";

const best = [products[6], products[2], products[7], products[4]];
const faqs = [
  ["Is the price really fixed?", "Yes — the showroom runs a fixed-price policy. The tag you see is the price you pay in store. Prices on this demo site are demo prices until the shop publishes its real list."],
  ["Can I put my own name and number on a jersey?", "Yes. Custom football and cricket jersey sets come with personalised name and number printing, your choice of design and colour — for individual and full team orders."],
  ["Where is the showroom?", `${site.address}. Open ${site.hours}, every day except Friday.`],
  ["How do I order?", "Message the shop on WhatsApp or Facebook, call us, or visit the showroom. This demo site's checkout is a preview only — orders placed here stay in your browser and do not reach the shop yet."],
  ["What else does RED TAG sell?", "Hoodies, sweatshirts, sweaters and knitted polos, puffer jackets, winter vests, denim, trousers, shirts and slides — an export collection, refreshed through the season."],
];
export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-paper">
        <div className="absolute inset-0 halftone opacity-60" aria-hidden />
        <p className="display outline-text absolute -top-2 left-0 text-[24vw] leading-none whitespace-nowrap select-none pointer-events-none" aria-hidden>REDTAG REDTAG</p>
        <div className="relative mx-auto max-w-7xl px-4 pt-14 pb-10 lg:pt-20 lg:pb-16 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="tag text-xs uppercase">Trusted Export Collection · Sylhet</span>
              <h1 className="display text-[17vw] sm:text-8xl xl:text-[8.5rem] mt-5">Wear the<br /><span className="text-red">red tag.</span><br />Own the winter.</h1>
              <p className="mt-5 text-base sm:text-lg text-ink/70 max-w-xl font-medium">Sweaters, puffers and custom jersey sets from East Zindabazar — export quality at a <strong className="text-ink">fixed price</strong>. No bargaining. No games. {site.slogan}</p>
              <div className="flex flex-wrap gap-3 mt-7">
                <Link href="/shop" className="btn btn-red">Shop the drop</Link>
                <Link href="/collections/custom-jerseys" className="btn btn-ghost">Custom jerseys</Link>
              </div>
              <div className="flex flex-wrap gap-x-8 gap-y-3 mt-9 text-sm font-extrabold uppercase tracking-widest">
                <span><span className="display text-3xl text-red align-middle mr-1.5">12</span> styles live</span>
                <span><span className="display text-3xl text-red align-middle mr-1.5">01</span> fixed price</span>
                <span><span className="display text-3xl text-red align-middle mr-1.5">6</span> days open</span>
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-5 relative">
            <Reveal delay={120}>
              <div className="relative border-2 border-ink bg-cream shadow-[14px_14px_0_#111113]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/puffer-cream.webp" alt="Cream three-stripe puffer jacket" className="w-full aspect-[3/4] object-cover object-top" />
                <span className="absolute top-4 left-0 tag uppercase text-xs">Winter drop</span>
                <Link href="/product/cream-three-stripe-puffer" className="absolute bottom-4 left-4 right-4 sm:left-auto bg-paper border-2 border-ink px-4 py-3 flex items-center gap-4 hover:bg-ink hover:text-paper transition">
                  <span><span className="block font-extrabold text-sm">Cream Three-Stripe Puffer</span><span className="text-xs text-mute font-bold">Demo price · Fixed in store</span></span>
                  <span className="tag text-sm">{taka(2150)}</span>
                </Link>
              </div>
              <div className="floaty absolute -top-5 -right-2 sm:-right-5 bg-red text-white px-4 py-3 rotate-[-3deg] shadow-xl">
                <p className="display text-2xl leading-none">Fixed<br />Price</p>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/jersey-maroon.webp" alt="Maroon custom jersey set" className="hidden sm:block absolute -bottom-8 -left-10 w-44 border-2 border-ink rotate-[-4deg] shadow-[8px_8px_0_#e10600]" />
            </Reveal>
          </div>
        </div>
      </section>
      <Marquee items={["Fixed Price", "Export Collection", "Custom Jerseys", "East Zindabazar Sylhet", "Quality You Can Feel"]} />

      {/* CATEGORIES */}
      <section className="mx-auto max-w-7xl px-4 py-16 lg:py-24">
        <Reveal><div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div><p className="text-xs font-extrabold uppercase tracking-[.3em] text-red">Pick your lane</p>
          <h2 className="display text-5xl sm:text-7xl mt-2">Three ways<br />to get tagged</h2></div>
          <Link href="/shop" className="btn btn-ghost">View everything</Link>
        </div></Reveal>
        <div className="grid md:grid-cols-3 gap-5">
          {categories.map((c, i) => (
            <Reveal key={c.slug} delay={i * 110}>
              <Link href={`/collections/${c.slug}`} className={`group block border-2 border-ink bg-white/70 overflow-hidden hover:shadow-[10px_10px_0_#e10600] transition-shadow ${i === 1 ? "md:translate-y-8" : ""}`}>
                <div className="overflow-hidden bg-cream">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.img} alt={c.name} loading="lazy" className={`card-img w-full object-cover ${c.slug === "custom-jerseys" ? "aspect-[6/5]" : "aspect-[4/5]"} ${c.slug === "sweaters" ? "max-h-[420px] mx-auto" : ""}`} />
                </div>
                <div className="p-5">
                  <p className="display text-4xl group-hover:text-red transition-colors">{c.name}</p>
                  <p className="text-sm text-ink/65 mt-2 font-medium">{c.line}</p>
                  <p className="mt-4 text-xs font-extrabold uppercase tracking-[.22em]">Shop now <span className="text-red">→</span></p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* BEST SELLERS */}
      <section className="bg-cream/70 border-y-2 border-ink">
        <div className="mx-auto max-w-7xl px-4 py-16 lg:py-24">
          <Reveal><div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div><p className="text-xs font-extrabold uppercase tracking-[.3em] text-red">Moving fast</p>
            <h2 className="display text-5xl sm:text-7xl mt-2">Best sellers</h2></div>
            <p className="text-sm font-bold text-ink/60 max-w-xs">Hover for quick add. Every price tagged, every tag fixed. Demo prices shown.</p>
          </div></Reveal>
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
            {best.map((p, i) => <ProductCard key={p.slug} p={p} delay={i * 90} />)}
          </div>
        </div>
      </section>

      {/* FIXED PRICE BAND */}
      <section className="relative bg-ink text-paper overflow-hidden">
        <p className="display outline-paper absolute bottom-0 right-0 text-[18vw] leading-none whitespace-nowrap select-none pointer-events-none" aria-hidden>FIXED FIXED</p>
        <div className="relative mx-auto max-w-7xl px-4 py-16 lg:py-24 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="tag tag-paper text-xs uppercase">The REDTAG promise</span>
              <h2 className="display text-5xl sm:text-7xl mt-5">One tag.<br />One price.<br /><span className="text-red-bright">Zero haggling.</span></h2>
              <p className="text-paper/70 mt-5 max-w-xl font-medium">Walk into the Zindabazar showroom and the price on the tag is the price at the counter — for the student, for the team captain, for everyone. That is how a small Sylhet shop earns trust.</p>
            </Reveal>
          </div>
          <div className="lg:col-span-5 grid grid-cols-2 gap-px bg-paper/20 border border-paper/20 self-center">
            {[["10–10", "Open hours, Fri closed"], ["145", "Dishari, Hawapara"], ["100%", "Fixed-price tags"], ["2", "Jersey sports: football + cricket"]].map(([n, l]) => (
              <div key={l} className="bg-ink p-6"><p className="display text-5xl text-red-bright">{n}</p><p className="text-xs font-extrabold uppercase tracking-widest text-paper/60 mt-2">{l}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* JERSEY BUILDER */}
      <section className="bg-coal text-paper">
        <div className="mx-auto max-w-7xl px-4 py-16 lg:py-24"><Reveal><JerseyBuilder /></Reveal></div>
      </section>
      <Marquee dark={false} items={["Your Name", "Your Number", "Your Team", "Designed For You", "Made To Represent You"]} />

      {/* CLEARANCE + MORE IN STORE */}
      <section className="mx-auto max-w-7xl px-4 py-16 lg:py-24 grid lg:grid-cols-2 gap-5">
        <Reveal>
          <div className="h-full bg-red text-white p-8 sm:p-10 relative overflow-hidden">
            <p className="display text-[7rem] leading-none absolute -right-3 -bottom-6 text-white/15 select-none" aria-hidden>40%</p>
            <span className="tag tag-paper text-xs uppercase">Stock clearance</span>
            <h3 className="display text-5xl sm:text-6xl mt-5">Up to 40% off<br />selected stock</h3>
            <p className="text-white/85 font-medium mt-4 max-w-md">The shop ran a clearance on selected items. Stock moves fast — message on WhatsApp to check what is left in your size before you visit.</p>
            <a href={site.whatsapp} target="_blank" rel="noreferrer" className="btn bg-ink text-paper mt-7">Ask on WhatsApp</a>
          </div>
        </Reveal>
        <Reveal delay={110}>
          <div className="h-full border-2 border-ink bg-white/70 p-8 sm:p-10">
            <span className="tag tag-dark text-xs uppercase">More in store</span>
            <h3 className="display text-5xl sm:text-6xl mt-5">Beyond the drop</h3>
            <div className="flex flex-wrap gap-2 mt-6">
              {["Hoodies", "Sweatshirts", "Henleys", "Winter Vests", "Denim", "Trousers", "Shirts", "Slides", "Custom Hoodies", "Custom Jackets"].map(t =>
                <span key={t} className="border-2 border-ink px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-widest hover:bg-ink hover:text-paper transition cursor-default">{t}</span>)}
            </div>
            <p className="text-ink/65 font-medium mt-6">New export pieces land through the season, including custom hoodies and jackets in single and double part, high GSM. Follow the page for fresh drops.</p>
            <a href={site.facebook} target="_blank" rel="noreferrer" className="btn btn-ghost mt-7">Follow on Facebook</a>
          </div>
        </Reveal>
      </section>

      {/* SHOWROOM */}
      <section className="bg-cream/70 border-y-2 border-ink">
        <div className="mx-auto max-w-7xl px-4 py-16 lg:py-24 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 relative">
            <Reveal>
              <div className="border-2 border-ink shadow-[12px_12px_0_#111113] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/puffer-black.webp" alt="Black hooded puffer jacket" loading="lazy" className="w-full aspect-[3/4] object-cover object-top" />
              </div>
              <span className="absolute -bottom-4 left-4 tag uppercase text-xs">Try it in store</span>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal delay={100}>
              <p className="text-xs font-extrabold uppercase tracking-[.3em] text-red">Visit the showroom</p>
              <h2 className="display text-5xl sm:text-7xl mt-3">East Zindabazar,<br />in the middle of it all</h2>
              <div className="grid sm:grid-cols-3 gap-px bg-line border border-line mt-8 text-sm">
                <div className="bg-paper p-5"><p className="text-[10px] font-extrabold uppercase tracking-[.25em] text-red mb-2">Address</p><p className="font-bold leading-relaxed">{site.address}</p></div>
                <div className="bg-paper p-5"><p className="text-[10px] font-extrabold uppercase tracking-[.25em] text-red mb-2">Hours</p><p className="font-bold leading-relaxed">{site.hours}<br />{site.hoursNote}</p></div>
                <div className="bg-paper p-5"><p className="text-[10px] font-extrabold uppercase tracking-[.25em] text-red mb-2">Contact</p><p className="font-bold leading-relaxed">{site.phoneDisplay}<br />{site.email}</p></div>
              </div>
              <div className="flex flex-wrap gap-3 mt-7">
                <a href={site.whatsapp} target="_blank" rel="noreferrer" className="btn btn-red">WhatsApp the shop</a>
                <Link href="/contact" className="btn btn-ghost">All contact options</Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-5xl px-4 py-16 lg:py-24">
        <Reveal><p className="text-xs font-extrabold uppercase tracking-[.3em] text-red text-center">Straight answers</p>
        <h2 className="display text-5xl sm:text-7xl mt-3 text-center">Before you ask</h2></Reveal>
        <div className="mt-10 border-2 border-ink divide-y divide-line bg-white/70">
          {faqs.map(([q, a], i) => (
            <Reveal key={q} delay={i * 60}>
              <details className="group px-6 py-5" open={i === 0}>
                <summary className="font-extrabold text-base sm:text-lg cursor-pointer list-none flex justify-between gap-4">{q}<span className="text-red display text-2xl leading-none group-open:rotate-45 transition-transform">+</span></summary>
                <p className="text-ink/65 font-medium mt-3 leading-relaxed">{a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative bg-red text-white overflow-hidden">
        <p className="display absolute inset-x-0 top-1/2 -translate-y-1/2 text-[16vw] leading-none whitespace-nowrap text-white/10 select-none pointer-events-none text-center" aria-hidden>REDTAG</p>
        <div className="relative mx-auto max-w-7xl px-4 py-16 lg:py-20 text-center">
          <Reveal>
            <h2 className="display text-5xl sm:text-7xl">Your size is waiting<br />in Zindabazar</h2>
            <p className="text-white/85 font-medium mt-4">Message the shop, check your size, walk in. Fixed price, export quality.</p>
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              <a href={site.whatsapp} target="_blank" rel="noreferrer" className="btn bg-ink text-paper">WhatsApp {site.phoneDisplay}</a>
              <Link href="/shop" className="btn border-2 border-white text-white hover:bg-white hover:text-red">Shop online demo</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
