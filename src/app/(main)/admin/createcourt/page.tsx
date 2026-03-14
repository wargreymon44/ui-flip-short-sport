'use client';

import { Alert, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { CourtInput, courtSchema } from '@/lib/schemas/court.schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, Loader } from 'lucide-react';
import Link from 'next/link';
import { useTransition } from 'react';
import { Controller, useForm } from 'react-hook-form';

export default function CourtForm() {
  const {
    handleSubmit,
    control,
    setError,
    formState: { errors },
  } = useForm<CourtInput>({
    defaultValues: {
      courtName: '',
      courtType: '',
      image: '',
      price: '',
    },
    resolver: zodResolver(courtSchema),
  });

  const [isPending, startTransition] = useTransition();

  const onSubmit = (data: CourtInput) => {
    startTransition(async () => {
      const res = await court(data);
      if (!res.success) {
        setError('root', {
          message: 'อีเมลล์หรือพาสเวิร์ดไม่ถูกต้อง',
        });
      }
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {errors.root && (
        <Alert variant="destructive" className="bg-red-100 mb-4 border-red-400">
          <AlertCircle />
          <AlertTitle>{errors.root.message}</AlertTitle>
        </Alert>
      )}
      <FieldGroup className="gap-4">
        {/* {courtName} */}
        <Controller
          control={control}
          name="courtName"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>ชื่อสนาม</FieldLabel>
              <Input
                {...field}
                id={field.name}
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        {/* {courtType} */}
        <Controller
          control={control}
          name="courtType"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>password</FieldLabel>
              <Input
                {...field}
                id={field.name}
                placeholder="Enter your password"
                aria-invalid={fieldState.invalid}
                type="password"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <div className="grid grid-cols-2 gap-3">
          <Field>
            <Button
              className="text-black font-semibold"
              disabled={isPending}
            ></Button>
          </Field>
          <Field>
            <Button className="text-black font-semibold">
              <Link href="/">สร้างสนาม</Link>
            </Button>
          </Field>
        </div>
      </FieldGroup>
    </form>
  );
}
