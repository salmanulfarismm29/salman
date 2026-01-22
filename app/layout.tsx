import { Cairo } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import ThemeProvider from "./components/theme/ThemeProvider";
import CursorLight from "./components/cursor/CursorLight";

/**
 * Font optimization using next/font
 * Cairo: A distinctive geometric typeface with an architectural, engineered feel
 * Perfect for visionary engineers who value precision and creative distinction
 */
const cairo = Cairo({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-cairo",
  preload: true,
  fallback: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'system-ui', 'sans-serif'],
});

/**
 * RootLayout Props
 */
interface RootLayoutProps {
  children: ReactNode;
}

/**
 * RootLayout Component
 * 
 * The entry point of the application.
 * Injects global components like ThemeProvider and CursorLight.
 * Optimizes font loading to prevent layout shifts.
 */
export const metadata = {
  metadataBase: new URL('https://salmanulfaris.com'), // Replace with your actual domain
  title: {
    default: "Salmanul Faris M M — Software Engineer & Technical Consultant",
    template: "%s | Salmanul Faris M M"
  },
  description: "Salmanul Faris M M is a visionary Software Engineer and Technical Consultant specializing in scalable architecture, stack selection, and full-stack development. Discover professional projects and technical insights.",
  keywords: ["Salmanul Faris M M", "Salmanul Faris", "Software Engineer", "Technical Consultant", "Stack Selection", "Full Stack Developer India", "Scalable Systems Architecture"],
  authors: [{ name: "Salmanul Faris M M" }],
  creator: "Salmanul Faris M M",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://salmanulfaris.com",
    title: "Salmanul Faris M M — Software Engineer & Technical Consultant",
    description: "Professional portfolio of Salmanul Faris M M. Specializing in high-performance web applications and technical strategy.",
    siteName: "Salmanul Faris M M Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Salmanul Faris M M — Software Engineer & Technical Consultant",
    description: "Software Engineer specializing in scalable architecture and technical decisions.",
    creator: "@salmanulfaris", // Replace with actual handle if exists
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  viewport: "width=device-width, initial-scale=1",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={cairo.variable} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var localTheme = localStorage.getItem('theme');
                  var supportDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  if (localTheme === 'dark' || (!localTheme && supportDarkMode)) {
                    document.documentElement.setAttribute('data-theme', 'dark');
                  } else {
                    document.documentElement.setAttribute('data-theme', 'light');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className={cairo.className}>
        <ThemeProvider>
          <CursorLight />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
