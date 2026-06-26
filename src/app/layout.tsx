import type { Metadata } from "next";
import { Bebas_Neue, Poppins } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "FXCODER ACADEMY | Learn. Build. Earn.",
  description: "Learn practical digital skills from pro creators and builders. Join the premium technology academy of the future.",
  openGraph: {
    title: "FXCODER ACADEMY",
    description: "Digital Skills For The Future.",
    type: "website",
    url: "https://fxcoder.academy",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${bebasNeue.variable} ${poppins.variable} font-sans bg-black text-white selection:bg-primary selection:text-black`}
      >
        {children}
      </body>
    </html>
  );
}
