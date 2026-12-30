import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const mona = localFont({
  src: "./fonts/mona-sans-latin.woff2",
  weight: "200 900",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
  variable: "--font-mona",
});

const title = "BHR AI | AI systems, built to fit";
const description =
  "Custom AI agents, fine tuned models, RAG pipelines, reporting dashboards, and full stack web and app development. Built in Nairobi, serving teams everywhere.";

export const metadata: Metadata = {
  metadataBase: new URL("https://bhr-ai.vercel.app"),
  title,
  description,
  keywords: [
    "AI agency Nairobi",
    "MCP integrations",
    "RAG pipelines",
    "fine tuned models",
    "AI agents Kenya",
    "M-Pesa Daraja integration",
    "monitoring and evaluation dashboards Kenya",
  ],
  openGraph: { title, description, type: "website", locale: "en_GB", url: "/", siteName: "BHR AI" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#c10f18" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={mona.variable}>
      <head>
        {/* Without JavaScript there is no film, so show the finished scene straight away. */}
        <noscript>
          <style>{`.stage .draped{opacity:1}.stage .flood{-webkit-mask:none;mask:none}`}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
