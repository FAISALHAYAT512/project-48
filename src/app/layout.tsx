import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Titanic Disaster Awareness",
  description: "Learn about the Titanic disaster, its causes, effects, and lessons",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header style={{ background: "#4682B4", padding: "15px", color: "white" }}>
          <nav style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
            <Link href="/">Home</Link>
            <Link href="/causes-voyage">Causes & Voyage</Link>
            <Link href="/effects-lessons">Effects & Lessons</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer style={{ background: "#2C3E50", color: "white", padding: "15px", textAlign: "center" }}>
          🚢 Titanic Disaster Awareness © {new Date().getFullYear()}
        </footer>
      </body>
    </html>
  );
}
