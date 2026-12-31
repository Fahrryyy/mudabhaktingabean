import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { albums } from "@/lib/content";
export function generateStaticParams() { return albums.map((item) => ({ slug: item.slug })); }
export default async function AlbumDetail({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const album = albums.find((item) => item.slug === slug); if (!album) notFound(); return <main className="section bg-[var(--paper)]"><div className="site-container"><Link href="/galeri" className="font-bold text-[var(--red)]">← Semua album</Link><p className="kicker mt-10">Arsip dokumentasi</p><h1 className="mt-3 text-4xl font-extrabold sm:text-6xl">{album.title}</h1><p className="mt-4 max-w-2xl text-lg text-[var(--ink-soft)]">{album.description}</p><div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{album.images.map((image) => <Image key={image.src} src={image.src} alt={image.alt} width={1400} height={933} className="aspect-[4/3] w-full rounded-xl object-cover" />)}</div></div></main>; }
