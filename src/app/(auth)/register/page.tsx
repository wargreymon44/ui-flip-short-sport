import RegisterForm from '@/components/features/auth/register-form';
import { Button } from '@/components/ui/button';
import { MoveLeft } from 'lucide-react';
import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'สมัครสมาชิก',
};

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex justify-center items-center">
      <div className="grid gap-6 min-w-xl p-4 mx-auto">
        {/* {Back Button} */}
        <div>
          <Button variant="ghost" className="rounded-full size-10" asChild>
            <Link href="/login">
              <MoveLeft />
            </Link>
          </Button>
        </div>

        {/* {Title} */}
        <div>
          <h1 className="text-orange-600 text-4xl font-semibold text-center">
            สมัครสมาชิก
          </h1>
        </div>

        {/* {Register form} */}
        <RegisterForm />

        {/* {Already have an account button} */}
        <Button variant="outline" className="rounded-full" asChild>
          <Link href="/login">มีบัญชีอยู่แล้ว</Link>
        </Button>
      </div>
    </div>
  );
}
