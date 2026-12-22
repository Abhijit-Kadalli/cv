import type { Metadata } from "next";
import { Fraunces, IBM_Plex_Mono, Source_Sans_3 } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/content";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} — Neuro AI / BCI engineer`,
  description: site.summary,
  openGraph: {
    title: `${site.name} — Neuro AI / BCI engineer`,
    description: site.summary,
    type: "website",
    url: site.url,
  },
  twitter: {
    card: "summary",
    title: `${site.name} — Neuro AI / BCI engineer`,
    description: site.summary,
  },
};

const themeScript = `
(function () {
  try {
    var stored = localStorage.getItem("theme");
    var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    var theme = stored || (prefersDark ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme);
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="canonical" href={site.url} />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: site.name,
              email: site.email,
              jobTitle: "Researcher, Data and Computational Neuroscience",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Bangalore",
                addressCountry: "IN",
              },
              affiliation: {
                "@type": "Organization",
                name: "Dognosis Private Limited",
              },
              alumniOf: {
                "@type": "CollegeOrUniversity",
                name: "National Institute of Technology Goa",
              },
              sameAs: [site.linkedin, site.github],
              url: site.url,
            }),
          }}
        />
      </head>
      <body className={`${display.variable} ${body.variable} ${mono.variable}`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
