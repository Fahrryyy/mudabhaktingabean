import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Muda Bhakti Ngabean",
  description: "Website komunitas Muda Bhakti Ngabean.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
