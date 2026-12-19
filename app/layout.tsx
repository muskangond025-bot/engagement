import type { Metadata } from "next";
import {
  Cinzel,
  Cormorant_Garamond,
  Forum,
  Libre_Baskerville,
  Montserrat,
  Parisienne,
  Playfair_Display,
} from "next/font/google";
import { AgentationOverlay } from "@/components/AgentationOverlay";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const forum = Forum({
  variable: "--font-forum",
  subsets: ["latin"],
  weight: ["400"],
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const parisienne = Parisienne({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["400"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const libreBaskerville = Libre_Baskerville({
  variable: "--font-baskerville",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Southern Serenade — Wedding Invitation",
  description:
    "An heirloom South Indian wedding invitation crafted with warm parchment, gold foil, and crimson accents.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${forum.variable} ${cormorantGaramond.variable} ${playfairDisplay.variable} ${parisienne.variable} ${montserrat.variable} ${libreBaskerville.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#EBDCB9] text-[#352520] selection:bg-[#731924]/15 selection:text-[#731924]">
        {children}
        <AgentationOverlay />
      </body>
    </html>
  );
}
