import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { couple, weddingDateDisplay } from "@/lib/config";

export const metadata: Metadata = {
  title: `${couple.partnerOne} & ${couple.partnerTwo} — ${weddingDateDisplay}`,
  description: `Join us as we celebrate the wedding of ${couple.fullNames} on ${weddingDateDisplay}.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col bg-paper text-ink font-body">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
