import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Belance Jason (Darell) | Portfolio & 3D Journey",
  description:
    "Curious Engineer. Building, Learning, and Solving. Portfolio of Belance Jason Darell - Backend & Cloud Engineering.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className="dark h-full antialiased">
      <body className="min-h-full bg-[#030712] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200 font-sans overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
