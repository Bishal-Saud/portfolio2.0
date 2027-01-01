
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import HireMe from "@/Components/HireMe";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Bishal Saud | Full-Stack Developer & QA-Focused Web Builder",
  description:
    "Full-stack developer building fast, reliable websites with Next.js, React, and the MERN stack—backed by a strong QA mindset for clean, bug-free user experiences.",
  icons: {
    icon: "/images/personal/logoicon.png?v=2",
  },
};

export default function RootLayout({ children }) {
  return (
   <html lang="en" className="scroll-smooth">
  <body
    className={`${inter.className} min-h-screen bg-white text-zinc-900 antialiased transition-colors dark:bg-[#030712] dark:text-zinc-100`}
  >
        <div className="flex min-h-screen flex-col">
          <Navbar />

          <div className="flex-1">{children}</div>

          <Footer />
        </div>
      </body>
    </html>
  );
}