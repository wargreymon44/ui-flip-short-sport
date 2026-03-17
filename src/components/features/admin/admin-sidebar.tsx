'use client';

import { Button } from '@/components/ui/button';
import { logout } from '@/lib/actions/auth.action';

import { Camera, DoorOpen } from 'lucide-react';
import Link from 'next/link';

export default function AdminSideBar() {
  return (
    <div className=" bg-[#D9D9D9] top-14 left-0 h-[calc(150vh-2.5rem)] p-2">
      <div className="px-4 font-bold text-xl text-center py-12">
        <Camera className="flex-col mx-0.5 " />
        <Link href="/admin/upload">อัพโหลด</Link>
      </div>

      <div className="px-4 font-bold text-xl text-center py-12">
        สถานะการจองของลูกค้า
      </div>

      <div className="px-4 font-bold text-xl text-center py-12">
        <DoorOpen />
        <Button onClick={() => logout()}>ออกจากระบบ</Button>
      </div>
    </div>
  );
}
