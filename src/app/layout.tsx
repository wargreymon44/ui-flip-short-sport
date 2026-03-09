import Link from 'next/link';
import './globals.css';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`antialiased`}>
        <header className="bg-[#E95F14] p-6">
          <nav className="bg-[#FFFAF0] flex justify-center items-center gap-2 p-3">
            <Link href="/">หน้าแรก</Link>
            <Link href="/login">เข้าสู่ระบบ</Link>
            <Link href="/register">สมัครสมาชิก</Link>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
