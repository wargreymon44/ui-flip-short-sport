import z from 'zod';

export const registerSchema = z.object({
  firstName: z
    .string()
    .min(1, 'จำเป็นต้องกรอก ชื่อ: ชื่อควรตั้งเป็นตัวอักษร a-z, A-Z'),
  lastName: z
    .string()
    .min(1, 'จำเป็นต้องกรอก นามสกุล: นามสกุลควรตั้งเป็นตัวอักษร a-z, A-Z'),
  email: z.email('จำเป็นต้องกรอกอีเมลล์'),
  password: z
    .string()
    .regex(
      /^[0-9a-zA-Z]{6,}$/,
      'จำเป็นต้องกรอก พาสเวิร์ด: พาสเวิร์ด ควรตั้งเป็น ตัวเลข 0-9, a-z, A-Z',
    ),
  confirmPassword: z
    .string()
    .regex(
      /^[0-9a-zA-Z]{6,}$/,
      'จำเป็นต้องกรอก ยืนยันพาสเวิร์ด : ยืนยันพาสเวิร์ด ตัวเลข 0-9, a-z, A-Z',
    ),
});

export type RegisterInput = z.infer<typeof registerSchema>;

export const loginSchema = z.object({
  email: z.string().min(1, 'จำเป็นต้องกรอกอีเมลล์'),
  password: z
    .string()
    .regex(/^[0-9a-zA-Z]{6,}$/, 'จำเป็นต้องต้องกรอกพาสเวิร์ด'),
});

export type LoginInput = z.infer<typeof loginSchema>;
