"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { navigation } from "@/data/site";

export function Navbar() {
  const [open, setOpen] = useState(false);
  useEffect(() => { document.body.classList.toggle("menu-open", open); return () => document.body.classList.remove("menu-open"); }, [open]);
  return <><div className="topbar"><div className="site-container topbar-inner"><a href="https://maps.app.goo.gl/EGn9qxYMfzz1mheM9" target="_blank" rel="noreferrer">⌖ Padukuhan Ngabean, Banyurejo, Tempel, Sleman</a><span className="topbar-cms">Login CMS menyusul</span></div></div><header className="site-header"><nav className="site-container navbar" aria-label="Navigasi utama"><Link href="/" className="brand" onClick={() => setOpen(false)}><Image src="/images/logo/logo.webp" alt="Logo Muda Bhakti Ngabean" width={42} height={41} /><span>Muda Bhakti Ngabean<small>Karang Taruna</small></span></Link><button className="menu-toggle" type="button" aria-expanded={open} aria-controls="primary-menu" onClick={() => setOpen(!open)}><span>{open ? "Tutup" : "Menu"}</span><b>{open ? "×" : "☰"}</b></button><div id="primary-menu" className={`primary-menu ${open ? "is-open" : ""}`}><ul>{navigation.map((item) => <li key={item.href}><Link href={item.href} onClick={() => setOpen(false)}>{item.label}</Link></li>)}</ul><a className="button button-red" href="https://wa.me/62882008012345">Hubungi WA</a></div></nav></header></>;
}
