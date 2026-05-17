import type { Metadata } from "next";
import { Dancing_Script, Great_Vibes, Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const dancing = Dancing_Script({
  variable: "--font-dancing-script",
  subsets: ["latin"],
  weight: ["400"],
});

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Forever Khushboo ❤️",
  description:
    "A romantic proposal website made with love, soft animation, and cinematic storytelling.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${dancing.variable} ${greatVibes.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#09010f] text-white">{children}</body>
    </html>
  );
}
