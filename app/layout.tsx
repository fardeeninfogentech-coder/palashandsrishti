import type { Metadata } from "next";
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

export const metadata: Metadata = {
  metadataBase: new URL("https://palashandsrishti.vercel.app/"),

  openGraph: {
    title: "Palash Rajesh chhabada Weds Srishti Vijay jugani",
    description: "Join as they begin their forever. 17 & 18 January, 2027",
    url: "https://palashandsrishti.vercel.app/",
    siteName: "InviteArc",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Palash Rajesh chhabada Weds Srishti Vijay jugani",
      },
    ],
    type: "website",
  },


  twitter: {
    card: "summary_large_image",
    title: "Palash Rajesh chhabada Weds Srishti Vijay jugani",
    description: "Join as they begin their forever. 17 & 18 January, 2027",
    images: ["/og.jpg"],
  },

 other: {
    "og:image:secure_url": "https://palashandsrishti.vercel.app/og.jpg",
    "og:image:type": "image/jpeg",
  },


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
        {children}
      </body>
    </html>
  );
}
