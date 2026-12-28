import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { LanguageProvider } from "@/lib/LanguageContext";
import { EMAIL, SITE_URL } from "@/lib/site";
import "./globals.css";

const archivo = localFont({
  src: "./fonts/archivo-latin-wdth-normal.woff2",
  variable: "--font-archivo",
  weight: "100 900",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});

const title = "Brojim Digital | Website dan sistem untuk bisnes Malaysia";
const description =
  "Brojim Digital bina website, sistem syarikat, sistem ejen dan web apps ikut cara bisnes anda berjalan. Tempahan, stok, invois dan komisen dalam satu tempat.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: "Brojim Digital", locale: "ms_MY", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#000000" };

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Brojim Digital",
  url: SITE_URL,
  logo: `${SITE_URL}/brand/logo.png`,
  description,
  contactPoint: { "@type": "ContactPoint", contactType: "sales", telephone: "+60183577910", email: EMAIL, availableLanguage: ["ms", "en"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ms" data-scroll-behavior="smooth" className={`${archivo.variable} antialiased`}>
      <body className="flex min-h-screen flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
