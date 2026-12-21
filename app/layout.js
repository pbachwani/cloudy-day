import { Geist, Geist_Mono, Quicksand } from "next/font/google";
import { cookies } from "next/headers";
import Link from "next/link";
import { getCart } from "@/lib/shopify/api";
import "./globals.css";
import Navbar from "./components/Navbar";
import LenisProvider from "./components/LenisProvider";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Cloudy Day",
  description:
    "Skincare for every kind of day. Cloudy Day is a skincare brand that focuses on creating products that are gentle, effective, and suitable for all skin types.",
};

export default async function RootLayout({ children }) {
  const cookieStore = await cookies();
  const cartId = cookieStore.get("cartId")?.value ?? null;
  const cart = await getCart(cartId);
  const itemCount = cart?.totalQuantity ?? 0;

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${quicksand.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-PM6ZN0NQ3L"
        ></Script>
        <Script id="google-analytics">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-PM6ZN0NQ3L');
          `}
        </Script>
      </head>
      <body>
        <LenisProvider>
          {/* <header className="border-b border-neutral-200"></header> */}
          <Navbar itemCount={itemCount} />
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
