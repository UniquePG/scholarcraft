import { Fraunces, Source_Sans_3 } from "next/font/google";
import Providers from "@/components/Providers";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: {
    default: "ScholarCraft | PhD Thesis, Dissertation & Research Paper Assistance",
    template: "%s | ScholarCraft",
  },
  description:
    "ScholarCraft provides PhD thesis, Master's dissertation, research paper and journal publication assistance across every academic subject — with confidential, originality-focused delivery.",
  keywords: [
    "PhD thesis writing",
    "dissertation assistance",
    "research paper writing",
    "Scopus publication",
    "academic writing India",
    "ScholarCraft",
  ],
  openGraph: {
    title: "ScholarCraft | Thesis, Dissertation & Research Experts",
    description:
      "Academic writing assistance for PhD and Master's scholars — thesis, papers, synopsis, analysis and publication support.",
    type: "website",
    siteName: "ScholarCraft",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${sourceSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
