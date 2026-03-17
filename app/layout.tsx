import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export const metadata = {
  title: "App de Fitness",
  description: "Mi primer proyecto Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="flex min-h-screen flex-col bg-gray-50 text-gray-900">
        <Navbar />
        <main className="flex-1 p-8">{children}</main>
        <Footer />
      </body>
    </html>
  );
}