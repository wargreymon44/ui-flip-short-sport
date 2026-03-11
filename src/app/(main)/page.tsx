import { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Home',
};

export default function Home() {
  return (
    <div className="flex justify-center items-center min-h-screen flex-col mx-4">
      <p className="text-[#FE7411] font-bold text-4xl py-4">
        Welcome to Flip Short Sport
      </p>
      <Image alt="logo" src="/pngwing.png" width={350} height={250} />
    </div>
  );
}
