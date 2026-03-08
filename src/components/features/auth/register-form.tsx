import { Button } from '@/components/ui/button';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';

export default function RegisterForm() {
  return (
    <form>
      <FieldGroup>
        <div className="grid grid-cols-2 gap-3">
          {/* {ชื่อ} */}
          <Field>
            <FieldLabel>ชื่อ</FieldLabel>
            <Input placeholder="กรอกชื่อ" />
          </Field>
          {/* {นามสกุล} */}
          <Field>
            <FieldLabel>นามสกุล</FieldLabel>
            <Input placeholder="กรอกนามสกุล" />
          </Field>
        </div>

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

        {/* {confirmPassword} */}
        <Field>
          <FieldLabel>ยืนยันพาสเวิร์ด</FieldLabel>
          <Input placeholder="Enter your ConfirmPassword" />
        </Field>

        <Field>
          <Button className="text-black font-semibold">ลงทะเบียน</Button>
        </Field>
      </FieldGroup>
    </form>
  );
}
