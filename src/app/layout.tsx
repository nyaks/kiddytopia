import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

const poppins = Poppins({
  weight: ['400', '500', '600', '700', '800'],
  subsets: ["latin"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Kiddytopia | Where Learning, Play, and Adventure Come Together",
  description: "A children's play center, activity hub, and play café founded by Dr. Yvonne Nyakeri, a pediatric neurologist, providing safe, engaging, and developmentally enriching experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${poppins.variable} font-body bg-neutral-light text-slate-800 antialiased`}>
        {children}
      </body>
    </html>
  );
}
