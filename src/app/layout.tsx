import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HH Goa 2026 — Builder Passport Generator",
  description:
    "Generate your official HH Goa 2026 Builder Passport and Profile Frame in seconds. #FrameInGoa #HHGoa2026",
  keywords: ["HH Goa", "Hacker House Goa", "Builder Passport", "HHGoa2026", "FrameInGoa"],
  openGraph: {
    title: "HH Goa 2026 — Builder Passport Generator",
    description: "Generate your official HH Goa 2026 Builder Passport in seconds.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "HH Goa 2026 — Builder Passport Generator",
    description: "Generate your official HH Goa 2026 Builder Passport in seconds. #FrameInGoa",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Space+Grotesk:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
