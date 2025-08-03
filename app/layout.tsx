import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";
import Header from "@/components/Header/Header";
import { Roboto, Montserrat } from 'next/font/google';
import Footer from "@/components/Footer/Footer";

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '700'], // Choose weights you need
  variable: '--font-roboto',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-montserrat',
});

export const metadata: Metadata = {
  title: "Ecom",
  description: "Ecommerce app",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${roboto.variable} ${montserrat.variable}`}>
      <body>
        <Providers>
          <Header />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
