import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MenuQR – Update QR Code Menus Without Reprinting",
  description: "Let restaurants update digital menu prices and items instantly while keeping the same QR codes. No reprinting ever."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="8281957d-6aba-4f39-a33f-d4062c965ef4"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
