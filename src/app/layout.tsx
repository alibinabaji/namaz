import type { Metadata, Viewport } from "next";
import { Amiri, Vazirmatn } from "next/font/google";
import { AppShell } from "@/components/AppShell";
import "./globals.css";

const vazir = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazir",
});

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-amiri",
});

export const metadata: Metadata = {
  title: "نماز",
  description: "پیگیری نماز، قضا، تسبیح و قرآن — ذخیره روی همین دستگاه",
  appleWebApp: { capable: true, title: "نماز", statusBarStyle: "default" },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#0b7d89",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body className={`${vazir.className} ${vazir.variable} ${amiri.variable} antialiased`}>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
