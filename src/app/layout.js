import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar"; // Ensure your path is correct
import Footer from "@/components/Footer"; // Ensure your path is correct
import CustomCursor from "@/components/CustomCursor";
import NoiseOverlay from "@/components/NoiseOverlay";
import { ReactLenis } from "lenis/react";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "IMW Spaces | Premium Architecture & Interior Design",
  description: "Shaping better spaces through modern interiors, architectural precision, and uncompromising execution. Based in Lucknow, serving pan-India.",
  keywords: ["Interior Design", "Architecture", "Modular Kitchen", "Lucknow Interior Designer", "Premium Interiors", "IMW Spaces"],
  openGraph: {
    title: "IMW Spaces | Architectural Precision",
    description: "Modern spaces and detailed execution.",
    url: "https://imwspaces.in", 
    siteName: "IMW Spaces",
    images: [
      {
        url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop",
        width: 1200,
        height: 630,
      }
    ],
    locale: "en_IN",
    type: "website",
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-[#0A0A0A] text-white antialiased selection:bg-white selection:text-black cursor-none`}>
        <ReactLenis root>
          <NoiseOverlay />
          <CustomCursor />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ReactLenis>
      </body>
    </html>
  );
}