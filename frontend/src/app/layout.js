import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ParticlesBackground from "../components/ParticlesBackground";
import ClientProviders from "../components/ClientProviders";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "AlgoMaster - Tech Skill Enhancer",
  description: "AI-Powered DSA & System Design Learning Platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <ParticlesBackground />
        <ClientProviders />
        
        {/* Main Content Area */}
        <main className="flex-grow z-10 relative">
          {children}
        </main>
      </body>
    </html>
  );
}