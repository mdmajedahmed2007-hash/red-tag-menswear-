import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, products, site } from "@/lib/site";
import { ProductCard, Reveal } from "@/components/ui";

export function generateStaticParams() { return categories.map(c => ({ slug: c.slug })); }
export default function Collection({ params }: { params: { slug: string } }) {
  const cat = categories.find(c => c.slug === params.slug);
  if (!cat) notFound();
  const list = products.filter(p => p.category === cat.slug);
  const others = categories.filter(c => c.slug !== cat.slug);
  return (
    <>
      <section className="relative bg-ink text-paper overflow-hidden">
        <div className="absolute inset-0 halftone-paper opacity-50" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 py-14 lg:py-20 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <p className="text-xs font-extrabold uppercase tracking-[.3em] text-red-bright"><Link href="/shop" className="hover:text-paper">Shop</Link> / Collection</p>
            <h1 className="display text-6xl sm:text-8xl mt-3">{cat.name}</h1>
            <p className="text-paper/65 font-medium mt-4 max-w-xl">{cat.line}</p>
            <span className="tag mt-6 text-xs uppercase">{list.length} styles · Demo prices</span>
          </div>
          <div className="lg:col-span-4 hidden lg:block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={cat.img} alt={cat.name} className="w-full max-h-80 object-cover object-top border-2 border-paper/30 rotate-2" />
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-12 lg:py-16">
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
          {list.map((p, i) => <ProductCard key={p.slug} p={p} delay={(i % 4) * 70} />)}
        </div>
        {cat.slug === "custom-jerseys" && (
          <Reveal><div className="mt-12 bg-ink text-paper p-8 sm:p-10 grid md:grid-cols-3 gap-8">
            {[["01", "Pick a design", "Choose a set above, or bring your own colours and idea to the shop."],
              ["02", "Add name + number", "Personalised printing for every player — individual or full team."],
              ["03", "Represent", "Collect from Zindabazar and wear your identity on match day."]].map(([n, t, d]) => (
              <div key={n}><p className="display text-5xl text-red-bright">{n}</p><h3 className="font-extrabold uppercase tracking-widest mt-3">{t}</h3><p className="text-paper/65 text-sm font-medium mt-2">{d}</p></div>
            ))}
          </div></Reveal>
        )}
        <div className="mt-14 grid sm:grid-cols-2 gap-5">
          {others.map(c => (
            <Link key={c.slug} href={`/collections/${c.slug}`} className="group border-2 border-ink bg-white/70 p-7 flex items-center justify-between gap-4 hover:shadow-[8px_8px_0_#e10600] transition-shadow">
              <span><span className="text-[10px] font-extrabold uppercase tracking-[.25em] text-red">Next lane</span>
              <span className="display text-4xl block mt-1 group-hover:text-red transition-colors">{c.name}</span></span>
              <span className="display text-4xl text-red">→</span>
            </Link>
          ))}
        </div>
        <p className="text-center text-sm font-bold text-mute mt-12">Looking for hoodies, denim or trousers? More lands in store weekly — <a href={site.whatsapp} target="_blank" rel="noreferrer" className="text-red underline">ask on WhatsApp</a>.</p>
      </section>
    </>
  );
}
