import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { events } from "@/lib/content";
export function generateStaticParams() { return events.map((item) => ({ slug: item.slug })); }
export default async function AgendaDetail({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const item = events.find((entry) => entry.slug === slug); if (!item) notFound(); return <main className="section"><article className="site-container max-w-4xl"><Link href="/agenda" className="font-bold text-[var(--red)]">← Semua agenda</Link><p className="kicker mt-10">{item.recurrence}</p><h1 className="mt-3 text-4xl font-extrabold sm:text-6xl">{item.title}</h1><Image src={item.image} alt={item.title} width={788} height={1400} className="mt-8 max-h-[38rem] w-full rounded-2xl object-cover" /><p className="mt-8 text-xl leading-relaxed text-[var(--ink-soft)]">{item.description}</p></article></main>; }
