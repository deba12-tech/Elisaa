import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ELISAA – All Day Dining | Siliguri",
  description:
    "From Tokyo to Tuscany, from slow mornings to elegant evenings. ELISAA is Siliguri's most beautiful all-day dining experience. Japanese sushi, Pan-Asian, Continental, and Indian cuisine.",
  keywords: "Elisaa, restaurant Siliguri, all day dining Siliguri, best restaurant Siliguri, cafe Siliguri, sushi Siliguri, dimsum Siliguri",
  openGraph: {
    title: "ELISAA – All Day Dining",
    description: "Siliguri's most beautiful dining experience. Open every day.",
    type: "website",
    locale: "en_IN",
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
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#0a0a09" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>{children}</body>
    </html>
  );
}
