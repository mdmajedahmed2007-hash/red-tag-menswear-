import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/lib/site";

const pages: Record<string, { title: string; intro: string; body: [string, string][] }> = {
  delivery: { title: "Delivery Policy", intro: "Draft demo policy — final delivery terms are confirmed by the shop before any real order.",
    body: [
      ["How real orders work today", `Message RED TAG on WhatsApp (${site.phoneDisplay}) or visit the showroom at ${site.address}. The shop confirms stock, size and price with you directly.`],
      ["Delivery area & charge", "To be confirmed by the shop. This demo site shows a demo delivery charge at checkout only to preview the flow — it is not a published rate."],
      ["Custom jersey timing", "Custom name/number sets are printed to order. Production time depends on quantity — the shop confirms the date before you commit, especially for team orders."],
      ["Showroom pickup", `Pickup is available during showroom hours (${site.hours}, closed Fridays) once the shop confirms your item is ready.`],
    ] },
  returns: { title: "Returns & Exchange", intro: "Draft demo policy — the shop's final exchange terms will replace this text before launch.",
    body: [
      ["Check before you leave", "Please try sizes in the showroom where possible. Fixed-price export pieces move fast and the same size may not return to the rack."],
      ["Size exchange", "Exchange terms (time window, tag condition, receipt) are to be confirmed by the shop and published here. Until then, ask on WhatsApp before ordering."],
      ["Custom printed items", "Jerseys printed with your name and number are made for you, so they generally cannot be exchanged unless the print itself is wrong — final wording to be confirmed by the shop."],
      ["Damaged or wrong item", `If something arrives damaged or different from what was confirmed, contact the shop the same day on WhatsApp (${site.phoneDisplay}) with a photo.`],
    ] },
  privacy: { title: "Privacy Policy", intro: "Draft demo policy for this preview website.",
    body: [
      ["Demo orders", "Orders placed on this demo site are stored only in your own browser (localStorage). They are not sent to RED TAG, not stored on a server, and disappear if you clear browser data."],
      ["Contact details", "If you message the shop on WhatsApp, Messenger or email, those platforms' own privacy policies apply. The shop uses your number only to handle your order or enquiry."],
      ["No tracking sale", "This demo does not sell personal data. Analytics or advertising tools, if added at launch, will be listed here first."],
      ["Questions", `Write to ${site.email} or message the shop on WhatsApp at ${site.phoneDisplay}.`],
    ] },
};
export function generateStaticParams() { return Object.keys(pages).map(slug => ({ slug })); }
export default function Policy({ params }: { params: { slug: string } }) {
  const p = pages[params.slug];
  if (!p) notFound();
  return (
    <section className="mx-auto max-w-4xl px-4 py-14 lg:py-20">
      <span className="tag text-xs uppercase">Draft · Demo</span>
      <h1 className="display text-6xl sm:text-7xl mt-4">{p.title}</h1>
      <p className="text-ink/65 font-medium text-lg mt-4">{p.intro}</p>
      <div className="mt-10 grid gap-8">
        {p.body.map(([t, d]) => (
          <div key={t} className="border-l-4 border-red pl-6">
            <h2 className="display text-3xl">{t}</h2>
            <p className="text-ink/70 font-medium mt-2 leading-relaxed">{d}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-3 mt-12">
        <Link href="/contact" className="btn btn-red">Contact the shop</Link>
        <Link href="/shop" className="btn btn-ghost">Back to shop</Link>
      </div>
    </section>
  );
}
