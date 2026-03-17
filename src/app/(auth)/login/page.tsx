import LoginForm from '@/components/features/auth/login-form';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'เข้าสู่ระบบ',
};

export default function LoginPage() {
  return (
    <div className="h-[calc(100vh-111px)] flex justify-center items-center ">
      <div className="max-w-xl w-full px-8">
        <h1 className="text-orange-600 text-4xl font-semibold my-6 text-center">
          เข้าสู่ระบบ
        </h1>
        <LoginForm />
      </div>
    </div>
  );
}
