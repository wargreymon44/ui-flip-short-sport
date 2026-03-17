import { Button } from '@/components/ui/button';
import { courtService } from '@/lib/api/courts/court.service';
import Image from 'next/image';
import Link from 'next/link';

export default async function CourtDetailPage(
  props: PageProps<'/courts/[courtId]'>,
) {
  const params = await props.params;
  const res = await courtService.courtDetail(params.courtId);
  console.log(res);

  return (
    <>
      <div className="flex text-2xl text-center flex-col items-center justify-center m-10 [ min-h-[65vh]">
        <p className="p-4">{res.data.courtType}</p>
        <Image
          className="text-center"
          alt="image"
          src={res.data.images}
          width={700}
          height={200}
        />
        <p className="flex items-center justify-center p-4 text-2xl">
          {res.data.description}
        </p>
        <p className="flex items-center justify-center p-4 text-2xl">
          ชั่วโมงละ {res.data.pricePerHour} บาท
        </p>
        <Button className="text-black text-2xl">
          <Link href="/">จองเลย</Link>
        </Button>
      </div>
    </>
  );
}
