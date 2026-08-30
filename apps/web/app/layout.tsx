import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "gptcommand — AI Image Prompt Showcase & Studio",
  description:
    "Explore 21+ technical AI image prompts (/explodedview, /anatomy, /blueprint, /cutaway) with interactive before & after image sliders, 1-click prompt generator, and multi-model support.",
  keywords: ["AI prompt", "ChatGPT DALL-E", "Midjourney", "Flux", "exploded view", "blueprint", "x-ray", "cutaway", "prompt engineering"],
  authors: [{ name: "Ahmad Arif" }],
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    title: "gptcommand — Transform Standard Photos into Technical AI Masterpieces",
    description: "Interactive before/after showcase and prompt generator for ChatGPT, Midjourney, and Flux.",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans bg-[#090D16] text-[#F8FAFC] antialiased`}>
        {children}
        <Toaster position="bottom-right" theme="dark" richColors />
      </body>
    </html>
  );
}
