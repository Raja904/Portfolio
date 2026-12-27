import type { Metadata } from "next";
import { Newsreader, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rajeev Kandpal — AI Engineer & Builder",
  description:
    "AI Engineer building production multi-agent systems, LLM evaluation pipelines, RAG architectures, and full-stack AI products. Founder of Achal AI.",
  openGraph: {
    title: "Rajeev Kandpal — AI Engineer & Builder",
    description:
      "Production agentic AI, LLM evaluations, full-stack AI SaaS, and founder of Achal AI (engine.tryachal.com).",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rajeev Kandpal — AI Engineer & Builder",
    description:
      "Production agentic AI, LLM evaluations, full-stack AI SaaS, and founder of Achal AI.",
    creator: "@kandpalrajeev1",
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('rajeev-theme');
    if (saved === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${jakarta.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-bg text-ink antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
