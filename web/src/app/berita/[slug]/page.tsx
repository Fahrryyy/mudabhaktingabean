import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { news } from "@/lib/content";

export function generateStaticParams() { return news.map((item) => ({ slug: item.slug })); }
export default async function BeritaDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const item = news.find((entry) => entry.slug === slug); if (!item) notFound();
  return <main className="section"><article className="site-container max-w-4xl"><Link href="/berita" className="font-bold text-[var(--red)]">← Semua berita</Link><p className="kicker mt-10">{item.category}</p><h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-6xl">{item.title}</h1><Image src={item.image} alt={item.title} width={1400} height={933} className="mt-8 aspect-[16/9] w-full rounded-2xl object-cover" /><p className="mt-8 text-xl leading-relaxed text-[var(--ink-soft)]">{item.description}</p><p className="mt-5 text-lg leading-relaxed">{item.detail}</p></article></main>;
}
