import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Megan & Mackenzie",
  description: "Megan and Mackenzie are getting married in San Francisco.",
  openGraph: {
    title: "Megan & Mackenzie",
    description: "San Francisco · Date TBD",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
