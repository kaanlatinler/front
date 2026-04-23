import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import ResponsiveNav from "@/components/Home/Navbar/ResponsiveNav";
import Footer from "@/components/Home/Footer/Footer";
import ScrollToTop from "@/components/Helper/ScrollToTop";

const roboto = Roboto({
  weight: ["100", "300", "400", "500", "700", "900"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Paradise Emlak",
  description:
    "Find your dream home with Paradise Emlak - Your trusted real estate partner. Explore our wide range of properties and experience exceptional service.",
  icons: {
    icon: "./images/paradise_logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${roboto.className} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        {/* navbar */}
        <ResponsiveNav />
        {children}
        <Footer />
        {/* footer */}
        <ScrollToTop />
      </body>
    </html>
  );
}
