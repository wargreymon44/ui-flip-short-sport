import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Home',
};

export default function Home() {
  return (
    <div className="flex justify-center items-center min-h-screen p-4">
      <p className="text-[#FE7411] font-bold text-4xl">
        Welcome to Flip Short Sport
      </p>
    </div>
  );
}
