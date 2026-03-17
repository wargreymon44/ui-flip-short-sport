import { Button } from '@/components/ui/button';
import { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'หน้าแรก',
};

export default function Home() {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen mx-auto">
      <p className="text-[#FE7411] font-bold text-4xl py-4">
        Welcome to Flip Short Sport
      </p>
      <Image
        alt="logo"
        src="/pngwing.png"
        width={350}
        height={250}
        className="p-4 "
      />

      <Button>เข้าสู่เว็บไซต์</Button>
    </div>
  );
}
