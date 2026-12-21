import { site } from "@/lib/site";
import { Reveal } from "@/components/ui";

const cards = [
  ["WhatsApp", site.phoneDisplay, "Fastest reply — sizes, stock, team jersey lists.", site.whatsapp, "Message now"],
  ["Call the shop", site.phoneDisplay, "During showroom hours, 10 AM – 10 PM.", site.phoneHref, "Call now"],
  ["Messenger", "RED TAG Menswear", "Send a photo of what you like, ask your size.", site.messenger, "Open Messenger"],
  ["Email", site.email, "For team orders and anything detailed.", `mailto:${site.email}`, "Write email"],
];
export default function Contact() {
  return (
    <>
      <section className="relative bg-ink text-paper overflow-hidden">
        <p className="display outline-paper absolute -bottom-4 right-0 text-[15vw] leading-none whitespace-nowrap select-none pointer-events-none" aria-hidden>TALK TALK</p>
        <div className="relative mx-auto max-w-7xl px-4 py-16 lg:py-24">
          <span className="tag text-xs uppercase">Contact</span>
          <h1 className="display text-6xl sm:text-8xl mt-5">Talk to the shop</h1>
          <p className="text-paper/70 font-medium text-lg mt-5 max-w-2xl">No forms that go nowhere. Every button below reaches RED TAG directly.</p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-14 lg:py-20">
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {cards.map(([t, v, d, href, cta], i) => (
            <Reveal key={t} delay={i * 80}>
              <div className="h-full border-2 border-ink bg-white/70 p-7 flex flex-col hover:shadow-[8px_8px_0_#e10600] transition-shadow">
                <p className="text-[10px] font-extrabold uppercase tracking-[.28em] text-red">{t}</p>
                <p className="display text-3xl mt-3 break-words">{v}</p>
                <p className="text-sm text-ink/65 font-medium mt-3 flex-1">{d}</p>
                <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="btn btn-ink mt-6 !px-4">{cta}</a>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="grid lg:grid-cols-2 gap-5 mt-5">
          <Reveal>
            <div className="h-full bg-red text-white p-8 sm:p-10">
              <p className="text-[10px] font-extrabold uppercase tracking-[.28em] text-white/70">Showroom</p>
              <p className="display text-4xl sm:text-5xl mt-3 leading-[.95]">{site.address}</p>
              <p className="font-bold mt-5">{site.hours} · {site.hoursNote}</p>
              <a href={`https://www.google.com/maps/search/${encodeURIComponent("RED TAG Menswear East Zindabazar Sylhet")}`} target="_blank" rel="noreferrer" className="btn bg-ink text-paper mt-7">Open in Maps</a>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="h-full border-2 border-ink bg-cream/70 p-8 sm:p-10">
              <p className="text-[10px] font-extrabold uppercase tracking-[.28em] text-red">Follow the drops</p>
              <p className="display text-4xl sm:text-5xl mt-3 leading-[.95]">Fresh stock,<br />first on social</p>
              <div className="flex flex-wrap gap-3 mt-7">
                <a href={site.facebook} target="_blank" rel="noreferrer" className="btn btn-ghost">Facebook</a>
                <a href={site.instagram} target="_blank" rel="noreferrer" className="btn btn-ghost">Instagram</a>
                <a href={site.tiktok} target="_blank" rel="noreferrer" className="btn btn-ghost">TikTok</a>
              </div>
              <p className="text-sm text-ink/60 font-medium mt-5">@redtag.menswear on Instagram · @red.tag.menswear on TikTok</p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
