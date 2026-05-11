import type { Metadata } from "next";
import { Oswald, Inter } from "next/font/google";
import "./globals.css";

const oswald = Oswald({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "SPARTANS Hardcore & Fitness | Premium Unisex Gym in Dombivli East",
  description:
    "Transform your body at SPARTANS Hardcore & Fitness Gym — Dombivli East's premier unisex fitness destination. K11-certified trainers, world-class equipment, CrossFit, personal training & more. Join the Spartan army today.",
  keywords: [
    "gym in dombivli",
    "fitness center dombivli east",
    "spartans gym",
    "personal training dombivli",
    "crossfit dombivli",
    "best gym near me",
    "unisex gym maharashtra",
  ],
  openGraph: {
    title: "SPARTANS Hardcore & Fitness | Premium Gym Dombivli",
    description:
      "Dombivli East's elite fitness destination. K11-certified trainers, modern equipment, proven transformations.",
    type: "website",
    locale: "en_IN",
    siteName: "SPARTANS Hardcore & Fitness",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" data-scroll-behavior="smooth">
      <body className={`${oswald.variable} ${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
