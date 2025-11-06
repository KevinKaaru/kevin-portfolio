// app/layout.tsx
import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Kevin Kaaru | Software Developer (React | Next.js | Tailwind CSS)",
  description:
    "I'm Kevin Kaaru, a Software Developer specializing in React, Next.js, Tailwind CSS, and Java Spring Boot. I create modern, responsive, and automated web applications using AI automation tools and scalable design.",
  keywords: [
    "Kevin Kaaru",
    "Software Developer",
    "React Developer",
    "Next.js Developer",
    "Tailwind CSS",
    "Java Spring Boot",
    "Full Stack Developer",
    "Frontend Developer",
    "AI Automation",
    "Web Developer in Kenya",
    "Portfolio Website",
  ],
  authors: [{ name: "Kevin Kaaru" }],
  openGraph: {
    title: "Kevin Kaaru | Software Developer Portfolio",
    description:
      "Portfolio of Kevin Kaaru — Software Developer skilled in React, Next.js, Tailwind CSS, and AI automation.",
    url: "https://kevin-portfolio.vercel.app", // Replace with your real deployed URL
    siteName: "Kevin Kaaru Portfolio",
    images: [
      {
        url: "/profile.jpg", // Use your actual profile image
        width: 800,
        height: 800,
        alt: "Kevin Kaaru Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kevin Kaaru | Software Developer",
    description:
      "Portfolio of Kevin Kaaru — Software Developer skilled in React, Next.js, Tailwind CSS, and automation tools.",
    images: ["/profile.jpg"],
  },
  metadataBase: new URL("https://kevin-portfolio.vercel.app"), // change when deployed
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}
