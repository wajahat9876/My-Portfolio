import type { Metadata } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/global/Navbar";

const display = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Wajahat Hassan | Full-Stack Developer — Web, Mobile & Backend",
  description:
    "Portfolio of Wajahat Hassan — Full-Stack Developer with 4+ years of experience building web applications, cross-platform mobile apps, and Node.js backends, with hands-on QA and deployment across Vercel, the App Store and Google Play.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={display.variable}>
      <body className="antialiased">
        <NavBar />
        {children}
      </body>
    </html>
  );
}
