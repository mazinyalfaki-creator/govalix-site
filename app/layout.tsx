import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Govalix Partners",
  description: "Strategic Business Consulting & Organizational Development",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className="bg-gray-50 text-gray-800">

        {/* Navbar */}
        <nav className="bg-white shadow-md">
          <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
            <h1 className="text-xl font-bold text-blue-600">
              Govalix Partners
            </h1>

            <div className="space-x-6">
              <Link href="/">الرئيسية</Link>
              <Link href="/about">من نحن</Link>
              <Link href="/services">خدماتنا</Link>
              <Link href="/contact">تواصل معنا</Link>
            </div>
          </div>
        </nav>

        {/* Page Content */}
        <main className="max-w-6xl mx-auto p-8">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-gray-900 text-white text-center p-6 mt-10">
          © 2026 Govalix Partners - جميع الحقوق محفوظة
        </footer>

      </body>
    </html>
  );
}