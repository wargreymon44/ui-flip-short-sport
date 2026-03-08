import { Button } from '@/components/ui/button';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import Link from 'next/link';

export default function LoginForm() {
  return (
    <form>
      <FieldGroup className="gap-4">
        {/* {Email} */}
        <Field>
          <FieldLabel>Email</FieldLabel>
          <Input placeholder="Enter your E-mail" />
        </Field>

        {/* {password} */}
        <Field>
          <FieldLabel>พาสเวิร์ด</FieldLabel>
          <Input placeholder="Enter your Password" />
        </Field>

        <div className="grid grid-cols-2 gap-3">
          <Field>
            <Button className="text-black font-semibold">เข้าสู่ระบบ</Button>
          </Field>
          <Field>
            <Button className="text-black font-semibold">
              <Link href="/register">สมัครสมาชิก</Link>
            </Button>
          </Field>
        </div>
      </FieldGroup>
    </form>
  );
}
