import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "../components/ui/toaster";
import { PageLoader } from "../components/ui/page-loader";
import { Suspense } from "react";
import { AuthProvider } from "../context/AuthContext";

export const metadata: Metadata = {
  title: "EventFlow",
  description: "Your go-to platform for event planning and booking.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased min-h-screen flex flex-col bg-background">
        <Suspense fallback={null}>
          <PageLoader />
        </Suspense>
        <AuthProvider>{children}</AuthProvider>
        <Toaster />
      </body>
    </html>
  );
}
