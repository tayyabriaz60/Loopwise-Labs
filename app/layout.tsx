import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Loopwise Labs | Close the loop",
    template: "%s | Loopwise Labs",
  },
  description:
    "Loopwise Labs turns data into automated, reliable action. We combine data science, AI automation, and DevOps into one connected workflow.",
  openGraph: {
    title: "Loopwise Labs | Close the loop",
    description:
      "Predictive models, AI automation, and deployment pipelines, built end to end.",
    type: "website",
    siteName: "Loopwise Labs",
  },
  icons: { icon: "/icon.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
