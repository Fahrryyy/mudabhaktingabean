import Link from "next/link";
import Image from "next/image";
import { news } from "@/lib/content";

export default function BeritaPage() {
  return <main className="section"><div className="site-container"><p className="kicker">Berita & sorotan</p><h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">Cerita dari dokumentasi nyata</h1><div className="mt-10 grid gap-6 md:grid-cols-2">{news.map((item) => <article key={item.slug} className="overflow-hidden rounded-2xl border border-[var(--line)] bg-white shadow-sm"><Image src={item.image} alt={item.title} width={1400} height={933} className="aspect-[16/10] w-full object-cover" /><div className="p-6"><p className="text-sm font-bold text-[var(--red)]">{item.category}</p><h2 className="mt-2 text-2xl font-extrabold">{item.title}</h2><p className="mt-3 text-[var(--ink-soft)]">{item.description}</p><Link className="mt-5 inline-flex min-h-11 items-center font-bold text-[var(--red)]" href={`/berita/${item.slug}`}>Baca selengkapnya →</Link></div></article>)}</div></div></main>;
}
