import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer"; // <--- Import Footer

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Studsthan",
  description: "Radiant Golden Studs",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className} style={{ 
        display: "flex", 
        flexDirection: "column", 
        minHeight: "100vh" // Ensures footer sticks to bottom
      }}>
        
        <Navbar />
        
        {/* Main Content grows to fill space */}
        <div style={{ flex: 1 }}>
          {children}
        </div>

        {/* Footer stays at the bottom */}
        <Footer />
        
      </body>
    </html>
  );
}