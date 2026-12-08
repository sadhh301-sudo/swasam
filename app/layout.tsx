
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SWASAM | Digital Sanga & Cooperative Bank Ledger System",
  description:
    "SWASAM unites community Sanga thrift circles with transparent cooperative banking—digital member ledgers, loan EMI tracking, bank-linkage audits, and automated profit distribution.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark h-full scroll-smooth antialiased">
      <body className="min-h-full bg-[#060814] font-sans text-slate-300 selection:bg-cyan-500/30 selection:text-cyan-200">
        {children}
      </body>
    </html>
  );
}
