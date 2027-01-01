import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Gestion de stock", description: "Gestion du magasin et des articles" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="fr"><body>{children}</body></html>; }
