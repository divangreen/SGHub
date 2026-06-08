import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SGHub — Singapore Government Services Dashboard",
  description:
    "SGHub is Singapore's ultimate one-stop dashboard for 100+ government portals, healthcare, housing, CPF, grants, transport and more. Find any service instantly.",
  keywords: "Singapore government services, SingPass, HDB, CPF, healthcare, CDC vouchers, Baby Bonus, passport renewal",
  openGraph: {
    title: "SGHub — Singapore's #1 Services Hub",
    description: "100+ Singapore government services in one place. Find anything instantly.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
