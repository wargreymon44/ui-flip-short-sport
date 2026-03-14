import z from 'zod';

export const courtSchema = z.object({
  courtName: z.string().min(1),
  courtType: z.string().min(1),
  image: z.string().min(1),
  price: z.string().min(1),
});

export type CourtInput = z.infer<typeof courtSchema>;
