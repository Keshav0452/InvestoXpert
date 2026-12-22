import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "InvestoXpert | India's #1 Real Estate Partner",
  description:
    "Discover verified residential and commercial real estate investments across Gurgaon, Noida, Pune, Mumbai, Bangalore, Hyderabad, Kolkata, and Dubai with InvestoXpert.",
  keywords: [
    "InvestoXpert",
    "real estate India",
    "luxury properties",
    "Gurgaon",
    "Noida",
    "Mumbai",
    "Bangalore",
    "Pune",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} antialiased`}>
      <body className="min-h-screen bg-white text-[#111111] font-sans overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
