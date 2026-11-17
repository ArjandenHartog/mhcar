import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";

export const metadata: Metadata = {
  title: "MH Car Cleaning",
  description: "Professionele Auto Detailing Service",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body className="antialiased">
        {children}
        <Script src="https://api.infaris.com/api/insights/script.js" data-api-key="ins_686b09f87f144022a1b69f43db601c230a7cfe2967174865" />
      </body>
    </html>
  );
}
