import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Finverse",
  description: "AI-Powered trading intelligence platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-100">
        <div className="flex min-h-screen">
          {/* Sidebar */}
          <aside className="w-64 border-r border-slate-800 p-4" >
            <div className="text-2xl font-bold mb-8">Finverse</div>
            <nav className="space-y-2">
              <a href="/dashboard" className="block hover:bg-slate-900 p-2 rounded">
              Dashboard
              </a>
              <a href="/screeners" className="block hover:bg-slate-900 p-2 rounded">
              Screeners
              </a>
              <a href="/reports" className="block hover:bg-slate-900 p-2 rounded">
                Reports
              </a>
            </nav>
          </aside>

          {/* Main content */}
          <main className="flex-1 p-6">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
