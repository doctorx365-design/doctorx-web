import type { Metadata } from "next";
import { Outfit, Playfair_Display, Lora, Dancing_Script } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
});

const script = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-script",
});

export const metadata: Metadata = {
  title: "DoctorX.AI | Intelligence, Compounded",
  description: "Bridging medical diagnostics and value investing to identify unassailable economic moats in the age of AI.",
  openGraph: {
    title: "DoctorX.AI | Intelligence, Compounded",
    description: "Bridging medical diagnostics and value investing to identify unassailable economic moats in the age of AI.",
    images: [
      {
        url: "/history-meets-future.png", // Using the etching as the OG image for that Heritage Tech feel
        width: 1024,
        height: 1024,
        alt: "DoctorX.AI Heritage Tech",
      },
    ],
  },
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          outfit.variable,
          playfair.variable,
          lora.variable,
          script.variable
        )}
      >
        {children}
      </body>
    </html>
  );
}
