import "./globals.css";
import "@fontsource-variable/inter";
import "@fontsource-variable/source-serif-4";

export const metadata = {
  title: "StudyBase — Berkeley coursework, taught back at you",
  description:
    "An AI study tutor that explains like a textbook, draws interactive " +
    "diagrams, and surfaces real Berkeley course resources.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
