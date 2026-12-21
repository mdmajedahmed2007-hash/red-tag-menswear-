import Link from "next/link";
import { notFound } from "next/navigation";
import { products, bySlug, categories } from "@/lib/site";
import { ProductCard, Reveal } from "@/components/ui";
import ProductClient from "@/components/product-client";

export function generateStaticParams() { return products.map(p => ({ slug: p.slug })); }
export default function ProductPage({ params }: { params: { slug: string } }) {
  const p = bySlug(params.slug);
  if (!p) notFound();
  const cat = categories.find(c => c.slug === p.category)!;
  const related = products.filter(x => x.category === p.category && x.slug !== p.slug).slice(0, 4);
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pt-8 pb-16 lg:pb-24">
        <p className="text-xs font-extrabold uppercase tracking-[.22em] text-mute">
          <Link href="/shop" className="hover:text-red">Shop</Link> / <Link href={`/collections/${cat.slug}`} className="hover:text-red">{cat.name}</Link> / <span className="text-ink">{p.name}</span>
        </p>
        <div className="grid lg:grid-cols-2 gap-10 xl:gap-16 mt-7">
          <Reveal>
            <div className="relative border-2 border-ink bg-cream shadow-[12px_12px_0_#111113] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.img} alt={p.name} className={`w-full object-cover ${p.category === "custom-jerseys" ? "aspect-[6/5]" : "aspect-[4/5]"} ${p.small ? "max-h-[520px] mx-auto object-contain bg-[#2a2d31]" : "object-top"}`} />
              {p.badge && <span className="absolute top-4 left-0 tag uppercase text-xs">{p.badge}</span>}
              <span className="absolute bottom-4 right-4 tag tag-dark text-xs uppercase">Fixed price</span>
            </div>
            <div className="flex gap-2 mt-4">
              {[p.img].map(src => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={src} src={src} alt="" className="w-20 h-20 object-cover border-2 border-red bg-cream" />
              ))}
              <div className="flex-1 border border-line bg-white/60 px-4 py-3 text-xs font-medium text-ink/65 flex items-center">
                {p.custom ? "Set includes jersey + shorts. Name & number printed to order." : "Photo from the shop floor. See it, feel the fabric, then decide — in Zindabazar."}
              </div>
            </div>
          </Reveal>
          <Reveal delay={110}>
            <p className="text-xs font-extrabold uppercase tracking-[.3em] text-red">{cat.name}</p>
            <h1 className="display text-5xl sm:text-7xl mt-3">{p.name}</h1>
            <p className="text-ink/70 font-medium text-base sm:text-lg mt-4 leading-relaxed">{p.blurb}</p>
            <p className="text-sm font-bold mt-4 flex items-center gap-2"><span className="w-4 h-4 rounded-full border border-ink/30 inline-block" style={{ background: p.colourHex }} />{p.colour}</p>
            <div className="mt-7"><ProductClient p={p} /></div>
          </Reveal>
        </div>
      </section>
      <section className="bg-cream/70 border-t-2 border-ink">
        <div className="mx-auto max-w-7xl px-4 py-14 lg:py-20">
          <Reveal><h2 className="display text-5xl sm:text-6xl mb-9">Complete the <span className="text-red">fit</span></h2></Reveal>
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
            {related.map((r, i) => <ProductCard key={r.slug} p={r} delay={i * 80} />)}
          </div>
        </div>
      </section>
    </>
  );
}
