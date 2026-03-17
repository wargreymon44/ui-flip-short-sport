'use client';

import { Button } from '@/components/ui/button';
import { logout } from '@/lib/actions/auth.action';

export default function UserSideBar() {
  return (
    <div className="w-50  bg-[#D9D9D9] top-14 left-0 h-[calc(150vh-2.5rem)] p-2">
      <div className="px-4 font-bold text-xl text-center py-12">
        ข้อมูลผู้ใช้
      </div>

      <div className="px-4 font-bold text-xl text-center py-12">
        สถานะการจองสนามบาส
      </div>

      <div className="px-4 font-bold text-xl text-center py-12">
        <Button onClick={() => logout()}>ออกจากระบบ</Button>
      </div>
    </div>
  );
}
