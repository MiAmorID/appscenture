import type { Metadata } from "next";
import { Space_Grotesk, Geist_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://appscenture.com"),
  title: "Appscenture | Digital Agency in Jakarta, Indonesia",
  description:
    "Appscenture is a full-service digital agency specializing in branding, web design, mobile apps, and digital marketing. We craft digital experiences that captivate and convert.",
  keywords: [
    "digital agency",
    "jakarta agency",
    "web design",
    "branding",
    "mobile apps",
    "video production",
    "digital marketing",
    "UI/UX design",
  ],
  authors: [{ name: "Appscenture" }],
  openGraph: {
    title: "Appscenture | Digital Agency in Jakarta, Indonesia",
    description:
      "We craft digital experiences that captivate audiences and drive results.",
    type: "website",
    locale: "en_US",
    siteName: "Appscenture",
  },
  twitter: {
    card: "summary_large_image",
    title: "Appscenture | Digital Agency in Jakarta, Indonesia",
    description:
      "We craft digital experiences that captivate audiences and drive results.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="lenis">
      <body
        className={`${spaceGrotesk.variable} ${geistMono.variable} antialiased bg-[#0a0a0a] text-white`}
      >
        {children}
      </body>
    </html>
  );
}
