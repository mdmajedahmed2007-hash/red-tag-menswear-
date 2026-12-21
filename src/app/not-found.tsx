import Link from "next/link";
export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <p className="display outline-text absolute inset-x-0 top-6 text-[26vw] leading-none text-center select-none pointer-events-none" aria-hidden>404</p>
      <div className="relative mx-auto max-w-3xl px-4 py-28 text-center">
        <span className="tag text-xs uppercase">Wrong rack</span>
        <h1 className="display text-6xl sm:text-7xl mt-6">This page is<br />out of stock</h1>
        <p className="text-ink/65 font-medium mt-4">The style you are looking for is not here. The good stuff is.</p>
        <div className="flex flex-wrap justify-center gap-3 mt-8">
          <Link href="/shop" className="btn btn-red">Shop all</Link>
          <Link href="/" className="btn btn-ghost">Home</Link>
        </div>
      </div>
    </section>
  );
}
