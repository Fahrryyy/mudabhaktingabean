import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Muda Bhakti Ngabean",
  description: "Website resmi Karang Taruna Muda Bhakti Ngabean.",
};

export const viewport: Viewport = {
  themeColor: "#C63D2F",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
