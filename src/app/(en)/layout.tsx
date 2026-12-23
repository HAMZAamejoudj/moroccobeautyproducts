import "@fontsource/hedvig-letters-serif/400.css";
import "@fontsource-variable/hanken-grotesk/wght.css";

import "../globals.css";
import type { Metadata, Viewport } from "next";

export const viewport: Viewport = { themeColor: "#16211c" };
export const metadata: Metadata = { icons: { icon: [{ url: "/favicon.ico" }, { url: "/icon-48.png", sizes: "48x48" }], apple: "/apple-touch-icon.png" } };

export default function Layout({ children }: { children: React.ReactNode }) {
  // Browser extensions add attributes to these two tags; that is not an error of the page.
  return (
    <html lang="en" dir="ltr" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
