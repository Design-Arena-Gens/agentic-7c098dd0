import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Civic Feedback Hub",
  description:
    "Citizen-facing portal to submit feedback, rate services, and generate accessible assets."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>{children}</body>
    </html>
  );
}
