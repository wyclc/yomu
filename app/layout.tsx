import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SavedProvider } from '@/store/saved-store';
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "YOMOO — Your City, Explored",
  description:
    "A digital concierge for digital nomads. Find local events, services, offers, and workspaces wherever you land.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <SavedProvider>
          {children}
        </SavedProvider>
      </body>
    </html>
  );
}
