import type { ReactNode } from "react";

import { GoogleAnalytics } from "@/components/google-analytics";
import { siteMetadata } from "@/lib/metadata";

import "./globals.css";

export const metadata = siteMetadata;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <GoogleAnalytics />
      </body>
    </html>
  );
}
