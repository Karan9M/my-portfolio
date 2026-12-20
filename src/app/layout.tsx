import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { Inter, Schibsted_Grotesk } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import "./globals.css";
import { ViewTransitions } from "next-view-transitions";
import TopNavbar from "@/components/top-navbar";
import Navbar from "@/components/navbar";
import { ScrollProgress } from "@/components/scroll-progress";

const fontSans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const schibstedGrotesk = Schibsted_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title: {
    default: "Karan Mavadiya | Full Stack Developer",
    template: `%s | Karan Mavadiya`,
  },
  description:
    "Karan Mavadiya is a Full Stack Developer from India, with expertise in React, Next.js, TypeScript and Node.js. I create modern web applications and have a passion for clean, efficient code. View my portfolio to see my latest projects and technical blog posts.",
  keywords: [
    "Karan Mavadiya",
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "Node.js Developer",
    "Web Developer India",
    "Software Engineer",
    "Karan Mavadiya Portfolio",
    "Karan Mavadiya Projects",
    "Karan Mavadiya Blog",
    "Karan Mavadiya Tech",
    "Karan Mavadiya Developer",
    "Karan Mavadiya Software Engineer",
    "Karan Mavadiya Web Developer",
    "Karan Mavadiya Full Stack Developer",
    "Karan Mavadiya React Developer",
    "Karan Mavadiya Next.js Developer",
    "Karan Mavadiya TypeScript Developer",
    "Karan Mavadiya Node.js Developer",
    "Karan Mavadiya Web Developer India",
    "Karan Mavadiya Software Engineer India",
    "Karan Mavadiya Full Stack Developer India",
    "Karan Mavadiya React Developer India",
    "Karan Mavadiya Next.js Developer India",
    "Karan Mavadiya TypeScript Developer India",
    "Karan Mavadiya Node.js Developer India",
    "Karan Mavadiya Web Developer India",
    "Karan Mavadiya Software Engineer India",
    "Karan Mavadiya Full Stack Developer India",
    "Product Engineer",
    "Product Engineer India",
    "Product Engineer from India",
    "Product Engineer from Ahmedabad",
    "Product Engineer from Gujarat",
  ],
  authors: [{ name: "Karan Mavadiya" }],
  creator: "Karan Mavadiya",
  publisher: "Karan Mavadiya",
  icons: {
    icon: [{ url: "/profile-pic.jpeg", type: "image/jpeg" }],
    apple: [{ url: "/profile-pic.jpeg", type: "image/jpeg" }],
  },
  alternates: {
    canonical: DATA.url,
  },
  openGraph: {
    title: "Karan Mavadiya | Full Stack Developer",
    description:
      "Full Stack Developer specializing in React, Next.js, TypeScript and Node.js. Check out my portfolio, projects and blog posts.",
    url: DATA.url,
    siteName: "Karan Mavadiya - Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/portfolio.png",
        width: 1200,
        height: 630,
        alt: "Karan Mavadiya - Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Karan Mavadiya | Full Stack Developer",
    description:
      "Full Stack Developer specializing in React, Next.js, TypeScript and Node.js",
    images: [
      {
        url: "/portfolio.png",
        width: 1200,
        height: 630,
        alt: "Karan Mavadiya - Full Stack Developer",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ViewTransitions>
      <html
        lang="en"
        className={cn(
          fontSans.variable,
          schibstedGrotesk.variable,
          GeistSans.variable,
          "font-sans antialiased",
        )}
        suppressHydrationWarning
      >
        <body className="bg-background text-foreground">
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <TooltipProvider delayDuration={0}>
              <ScrollProgress />
              <div className="portfolio-shell">
                <TopNavbar />
                <main className="mx-auto max-w-2xl px-4 pb-32">
                  {children}
                </main>
                <Navbar />
              </div>
            </TooltipProvider>
          </ThemeProvider>
        </body>
      </html>
    </ViewTransitions>
  );
}
