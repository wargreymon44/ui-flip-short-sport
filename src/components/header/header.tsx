import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-[#E95F14] p-6">
      <nav className="bg-[#FFFAF0] flex justify-center items-center gap-14 p-4">
        <Link href="/">หน้าแรก</Link>
        <Link href="/">เกี่ยวกับเรา</Link>
        <Link href="/">รูปภาพ</Link>
        <Link href="/courts">จองสนาม</Link>
        <Link href="/">ติดต่อเรา</Link>
        <Link href="/login">เข้าสู่ระบบ</Link>
        <Link href="/register">สมัครสมาชิก</Link>
        {/* {false && <Link href="/login">เข้าสู่ระบบ</Link>}
        {false && <Link href="/register">สมัครสมาชิก</Link>} */}
      </nav>
    </header>
  );
}
