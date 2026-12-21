"use client";
import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { products, categories } from "@/lib/site";
import { ProductCard, Reveal } from "@/components/ui";
import { useStore } from "@/lib/store";

function ShopInner() {
  const params = useSearchParams();
  const { wishlist } = useStore();
  const [cat, setCat] = useState("all");
  const [colour, setColour] = useState("all");
  const [sort, setSort] = useState("featured");
  const [q, setQ] = useState("");
  const [wishOnly, setWishOnly] = useState(params.get("wish") === "1");
  const colours = useMemo(() => [...new Set(products.map(p => p.colour))], []);
  const list = useMemo(() => {
    let l = products.filter(p =>
      (cat === "all" || p.category === cat) &&
      (colour === "all" || p.colour === colour) &&
      (!wishOnly || wishlist.includes(p.slug)) &&
      (q.trim() === "" || (p.name + " " + p.colour).toLowerCase().includes(q.toLowerCase())));
    if (sort === "low") l = [...l].sort((a, b) => a.price - b.price);
    if (sort === "high") l = [...l].sort((a, b) => b.price - a.price);
    if (sort === "name") l = [...l].sort((a, b) => a.name.localeCompare(b.name));
    return l;
  }, [cat, colour, sort, q, wishOnly, wishlist]);
  const chip = (active: boolean) => `px-4 py-2 border-2 text-xs font-extrabold uppercase tracking-widest transition ${active ? "bg-ink text-paper border-ink" : "border-ink/30 hover:border-ink"}`;
  return (
    <>
      <section className="relative bg-ink text-paper overflow-hidden">
        <p className="display outline-paper absolute -bottom-4 right-0 text-[16vw] leading-none whitespace-nowrap select-none pointer-events-none" aria-hidden>SHOP SHOP</p>
        <div className="relative mx-auto max-w-7xl px-4 py-14 lg:py-20">
          <span className="tag text-xs uppercase">All products · Demo prices</span>
          <h1 className="display text-6xl sm:text-8xl mt-4">The full rack</h1>
          <p className="text-paper/65 font-medium mt-3 max-w-lg">Twelve styles from the current drop. Filter by lane, colour or price — every tag fixed.</p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-10 lg:py-14">
        <div className="flex flex-col xl:flex-row xl:items-center gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            <button className={chip(cat === "all")} onClick={() => setCat("all")}>All</button>
            {categories.map(c => <button key={c.slug} className={chip(cat === c.slug)} onClick={() => setCat(c.slug)}>{c.name}</button>)}
            <button className={chip(wishOnly)} onClick={() => setWishOnly(!wishOnly)}>♥ Wishlist</button>
          </div>
          <div className="flex flex-wrap gap-2 xl:ml-auto">
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search styles…" className="border-2 border-ink/30 bg-white/70 px-4 py-2 text-sm font-bold w-44" />
            <select value={colour} onChange={e => setColour(e.target.value)} className="border-2 border-ink/30 bg-white/70 px-3 py-2 text-sm font-bold" aria-label="Colour">
              <option value="all">All colours</option>{colours.map(c => <option key={c}>{c}</option>)}
            </select>
            <select value={sort} onChange={e => setSort(e.target.value)} className="border-2 border-ink/30 bg-white/70 px-3 py-2 text-sm font-bold" aria-label="Sort">
              <option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="name">Name A–Z</option>
            </select>
          </div>
        </div>
        <p className="text-xs font-extrabold uppercase tracking-widest text-mute mb-5">{list.length} style{list.length !== 1 ? "s" : ""} shown</p>
        {list.length === 0
          ? <Reveal><div className="border-2 border-dashed border-ink/30 py-20 text-center"><p className="display text-4xl">Nothing on this rack</p><p className="text-mute font-medium mt-2">Try another filter — or clear the wishlist view.</p><button className="btn btn-red mt-6" onClick={() => { setCat("all"); setColour("all"); setQ(""); setWishOnly(false); }}>Reset filters</button></div></Reveal>
          : <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">{list.map((p, i) => <ProductCard key={p.slug} p={p} delay={(i % 4) * 70} />)}</div>}
      </section>
    </>
  );
}
export default function Shop() { return <Suspense><ShopInner /></Suspense>; }
