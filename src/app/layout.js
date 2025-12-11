import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Shafqat -Full-Stack Developer",
  description: " Full-Stack Developer at Meta. Building scalable web solutions that impact millions of users. React, Node.js, TypeScript, AWS.",
  keywords: "developer, portfolio, full-stack, react, node.js, typescript",
  openGraph: {
    title: "Shafqat - Full-Stack Developer",
    description: " Full-Stack Developer at Meta with 2+ years of experience",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white dark:bg-slate-900 transition-colors duration-300`}
      >
        {children}
      </body>
    </html>
  );
}
