import { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'หน้าแรก',
};

export default function welcome() {
  return (
    <div>
      <Image
        alt="picture"
        src="/1648627259TSR-MAR2-01"
        width={70}
        height={50}
      />
    </div>
  );
}
