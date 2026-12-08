import type { Metadata } from "next";
import "./globals.css";
import "./portfolio-design.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://yuvrajriyar.vercel.app"),
  title: "Yuvraj Riyar | Data & Business Analytics",
  description: "Portfolio of Yuvraj Riyar, a UC Davis Statistics (Applied) graduate building analytics systems across sports, operations, and financial decision-making.",
  icons: { icon: "/yr-badge.svg", shortcut: "/yr-badge.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
