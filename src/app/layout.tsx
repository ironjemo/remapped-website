
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "REMAPPED | Hypnosis & Life Coaching",
  description:
    "Explore hypnosis and life coaching with Jennifer Alardo in New York. Discover a more personal approach to reflection and growth.",
  keywords: [
    "REMAPPED",
    "Jennifer Alardo",
    "Hypnosis",
    "Life Coaching",
    "New York",
  ],
  authors: [{ name: "Jennifer Alardo" }],
  openGraph: {
    title: "REMAPPED | Hypnosis & Life Coaching",
    description:
      "Reconnect with yourself through hypnosis and life coaching.",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
