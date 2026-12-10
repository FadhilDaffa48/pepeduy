import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const jakarta = localFont({
  src: "./fonts/plus-jakarta-sans.woff2",
  variable: "--font-jakarta",
  weight: "200 800",
  display: "swap",
});

const description = "ExamMate helps university students decide what to study first and make a study plan that fits the time they have.";

export const metadata: Metadata = {
  metadataBase: new URL("https://exammate-five.vercel.app"),
  title: "ExamMate | Know what to study first",
  description,
  applicationName: "ExamMate",
  alternates: { canonical: "/" },
  icons: { icon: "/assets/app-icon.png" },
  openGraph: {
    title: "ExamMate | Know what to study first",
    description,
    siteName: "ExamMate",
    type: "website",
  },
  twitter: { card: "summary", title: "ExamMate | Know what to study first", description },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body>{children}</body>
    </html>
  );
}
