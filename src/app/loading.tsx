import Image from 'next/image';

export default function Loading() {
  return (
    <div className="min-h-screen flex justify-between items-center">
      <Image
        alt="FlipShotSport"
        src="vector-basketball-icon.png"
        width={40}
        height={40}
      />
    </div>
  );
}
