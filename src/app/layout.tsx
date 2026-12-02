import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Azra Ahmad Algifari",
  description: "Portofolio Azra Ahmad Algifari. Proyek pengembangan web untuk klien, pekerjaan paruh waktu, dan kuliah.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}
