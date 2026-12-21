import Link from "next/link";
import { site } from "@/lib/site";
import { Marquee, Reveal } from "@/components/ui";

export default function About() {
  return (
    <>
      <section className="relative bg-ink text-paper overflow-hidden">
        <p className="display outline-paper absolute -bottom-4 left-0 text-[16vw] leading-none whitespace-nowrap select-none pointer-events-none" aria-hidden>REDTAG</p>
        <div className="relative mx-auto max-w-7xl px-4 py-16 lg:py-24">
          <span className="tag text-xs uppercase">About RED TAG</span>
          <h1 className="display text-6xl sm:text-8xl mt-5 max-w-4xl">A small shop with a <span className="text-red-bright">fixed</span> promise</h1>
          <p className="text-paper/70 font-medium text-lg mt-6 max-w-2xl">RED TAG Menswear is a premium menswear showroom in East Zindabazar, Sylhet — a trusted export collection of sweaters, puffers, hoodies, denim and custom jersey sets, sold at one fixed price for everyone.</p>
        </div>
      </section>
      <Marquee items={["Quality You Can Feel", "Confidence You Can Wear", "Fixed Price", "Trusted Export Collection"]} />
      <section className="mx-auto max-w-7xl px-4 py-16 lg:py-24 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5">
          <Reveal>
            <div className="border-2 border-ink shadow-[12px_12px_0_#e10600] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/puffer-charcoal.webp" alt="Charcoal hooded puffer jacket" className="w-full aspect-[3/4] object-cover object-top" />
            </div>
          </Reveal>
        </div>
        <div className="lg:col-span-7 grid gap-8 content-start">
          {[
            ["Export collection, Sylhet heart", "The racks carry export pieces — knitted polos, cable sweaters, high-GSM hoodies and jackets, winter vests, denim, trousers, shirts and slides. What you see on the page is what is hanging in the showroom."],
            ["Fixed price, full stop", "A sign in the store says it plainly: FIXED PRICE. No inflated first quote, no bargaining theatre. Students, job holders and team captains all pay the tag price."],
            ["Your name on the back", "Custom football and cricket jersey sets are the shop's signature: personalised name and number, your design and colour, for one player or a whole squad. Not just a jersey — it's your identity."],
          ].map(([t, d], i) => (
            <Reveal key={t} delay={i * 90}>
              <div className="border-l-4 border-red pl-6">
                <h2 className="display text-4xl sm:text-5xl">{t}</h2>
                <p className="text-ink/65 font-medium mt-3 leading-relaxed max-w-xl">{d}</p>
              </div>
            </Reveal>
          ))}
          <Reveal delay={280}>
            <div className="grid grid-cols-3 gap-px bg-line border border-line text-center">
              {[["10–10", "Open daily*"], ["145", "Dishari, Hawapara"], ["01", "Fixed price"]].map(([n, l]) => (
                <div key={l} className="bg-white/70 p-6"><p className="display text-4xl sm:text-5xl text-red">{n}</p><p className="text-[10px] font-extrabold uppercase tracking-widest text-mute mt-2">{l}</p></div>
              ))}
            </div>
            <p className="text-xs text-mute font-bold mt-3">*Closed on Fridays. {site.address}</p>
            <div className="flex flex-wrap gap-3 mt-7">
              <Link href="/shop" className="btn btn-red">Shop the collection</Link>
              <Link href="/contact" className="btn btn-ghost">Visit / contact</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
