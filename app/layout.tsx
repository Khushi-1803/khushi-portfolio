import type { Metadata, Viewport } from "next";
import { Kanit } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";
import { CustomCursor } from "@/components/CustomCursor";
import { MobileNavigation } from "@/components/MobileNavigation";
import { PageTransition } from "@/components/PageTransition";
import { ScrollProgress } from "@/components/ScrollProgress";

const kanit = Kanit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-kanit",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://khushi-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Khushi | Full Stack MERN Developer",
    template: "%s | Khushi",
  },
  description:
    "Premium cinematic portfolio for Khushi, a Full Stack MERN Developer building React, Next.js, Node.js, Express, MongoDB, Firebase, AWS, and modern web experiences.",
  keywords: [
    "Khushi",
    "MERN Developer",
    "Full Stack Developer",
    "Next.js Developer",
    "React Developer",
    "Node.js Developer",
  ],
  authors: [{ name: "Khushi" }],
  creator: "Khushi",
  openGraph: {
    title: "Khushi | Full Stack MERN Developer",
    description:
      "A cinematic MERN developer portfolio featuring premium motion, projects, experience, certifications, and contact.",
    url: siteUrl,
    siteName: "Khushi Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Khushi | Full Stack MERN Developer",
    description: "Full Stack MERN Developer portfolio by Khushi.",
  },
  alternates: {
    canonical: siteUrl,
  },
};

export const viewport: Viewport = {
  themeColor: "#0C0C0C",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={kanit.variable}>
      <body className="noise font-kanit antialiased">
        <ScrollProgress />
        <CustomCursor />
        <MobileNavigation />
        <PageTransition>{children}</PageTransition>
        <Toaster
          position="bottom-center"
          toastOptions={{
            style: {
              background: "rgba(12,12,12,.82)",
              border: "1px solid rgba(255,255,255,.14)",
              color: "#D7E2EA",
              backdropFilter: "blur(18px)",
            },
          }}
        />
      </body>
    </html>
  );
}
