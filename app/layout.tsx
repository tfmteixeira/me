import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "./site";

const font = Montserrat({ subsets: ["latin"] });

const title = "Tiago Teixeira, Senior Frontend Engineer";
const description =
  "Senior Frontend Engineer in Aveiro, Portugal. Since 2018 I've built TV apps, a back office for mobile money, an online shop and website tools at Squarespace.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "Tiago Teixeira",
    locale: "en_US",
    url: "/",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: title }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={font.className}>{children}</body>
    </html>
  );
}
