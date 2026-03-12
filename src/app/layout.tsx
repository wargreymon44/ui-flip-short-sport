import Link from 'next/link';
import './globals.css';
import Image from 'next/image';
import { Prompt } from 'next/font/google';

const promptFont = Prompt({ subsets: ['latin'], weight: ['400'] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={` antialiased ${promptFont.className}`}>
        <header className="bg-[#E95F14] p-6">
          <nav className="bg-[#FFFAF0] flex justify-center items-center gap-14 p-4">
            <Link href="/">หน้าแรก</Link>
            <Link href="/">เกี่ยวกับเรา</Link>
            <Link href="/">รูปภาพ</Link>
            <Link href="/courts">จองสนาม</Link>
            <Link href="/">ติดต่อเรา</Link>
            <Link href="/login">เข้าสู่ระบบ</Link>
            <Link href="/register">สมัครสมาชิก</Link>
          </nav>
        </header>
        {children}
        <footer className="bg-[#2A6CC2] h-40 flex justify-around items-center">
          <div className="max-w-500">
            <h1 className=" text-white text-2xl p-2 max-w-50">
              Flip Short Sport
            </h1>
            <p className="text-white flex-col max-w-45">
              บริการให้เช่าสนาม ใจกลางเมือง ทั้งในรูปแบบ 3x3 และ 5x5
              สนามบาสติดแอร์
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex justify-between">
              <Image
                alt="facebook"
                src="/facebook-brands-solid.png"
                width={60}
                height={40}
              />
              <Image
                alt="facebook"
                src="/LINE_icon.png"
                width={55}
                height={40}
              />
            </div>
            <p className="text-white text-2xl font-mono">FlipShortSport</p>
          </div>

          <div className="max-w-35">
            <p className="text-white text-lg">
              เปิดบริการทุกวัน 11.00 - 20.00 น.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
