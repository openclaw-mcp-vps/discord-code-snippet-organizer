import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SnippetVault — Save & Search Discord Code Snippets",
  description: "A Discord bot with web dashboard that automatically detects, saves, and indexes code snippets from your programming servers with AI-powered tagging and search."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="504e1c12-5d68-4d49-8013-081e0da598a4"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
