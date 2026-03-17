import { courtService } from '@/lib/api/courts/court.service';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'จองสนาม',
};

export default async function CourtPage() {
  const data = await courtService.court();

  return (
    <div className="flex flex-col">
      <div className="text-5xl text-orange-500 justify-center font-bold flex p-4 ">
        จองสนาม
      </div>

      <div className="flex justify-around items-center min-h-[65vh]">
        {data.data.map((el) => {
          return (
            <div className="flex flex-col m-10" key={el.courtId}>
              <p className="text-2xl text-center p-4">{el.courtType}</p>
              <Link href={`courts/${el.courtId}`}>
                <Image
                  className="text-center"
                  alt="image"
                  src={el.images}
                  width={350}
                  height={200}
                />
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
