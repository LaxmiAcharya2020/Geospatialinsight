import type { Metadata } from "next";
import { Sora, Karla, Space_Mono } from "next/font/google";
import "./globals.css";
import SiteChrome from "@/components/site-chrome";

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-sora",
  display: "swap",
});

const karla = Karla({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-karla",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Geospatial Insight Services Pvt. Ltd. — Field-validated geospatial research, Kathmandu",
  description:
    "Geospatial Insight Services Pvt. Ltd. — open mapping, community research engagement and field-validated geospatial research in Kathmandu, Nepal.",
  icons: {
    icon: "/gis-logo.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sora.variable} ${karla.variable} ${spaceMono.variable}`}>
      <body>
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
