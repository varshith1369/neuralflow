import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NeuralFlow — AI-Driven Data Automation Platform",
  description: "Automate your entire data pipeline with NeuralFlow's advanced AI engine. Real-time insights, zero-code workflows, and enterprise-grade reliability.",
  keywords: "AI automation, data pipeline, machine learning, workflow automation, enterprise AI",
  authors: [{ name: "NeuralFlow" }],
  openGraph: {
    title: "NeuralFlow — AI-Driven Data Automation Platform",
    description: "Automate your entire data pipeline with NeuralFlow's advanced AI engine.",
    url: "https://neuralflow.ai",
    siteName: "NeuralFlow",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "NeuralFlow AI Platform" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "NeuralFlow — AI-Driven Data Automation Platform",
    description: "Automate your entire data pipeline with NeuralFlow's advanced AI engine.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#172B36",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
