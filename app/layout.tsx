import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dynastic Root — Estate, Heirship & Heritage",
  description:
    "Interactive lineage, two-record evidence gate, and estate / heirs-property console for the Briggs, Stewart and Philips lines of Trussville / Jefferson County, Alabama.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}