import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import SmoothScroll from "@/components/home/SmoothScroll";
import "./globals.css";

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "QDROdl — Court-ready QDROs for California retirement plans",
  description:
    "Generate a compliant domestic relations order in minutes—without paying $1,500+ in attorney fees. CalPERS, CalSTRS, LACERA, and more.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${interTight.variable} ${inter.variable}`}>
      <body className="bg-ice-200 font-body text-ink antialiased">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
