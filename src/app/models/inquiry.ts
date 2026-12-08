import { z } from 'zod';

export const InquirySchema = z.object({
  'e-mail': z.email(),
  name: z.string().min(1),
  surname: z.string().min(1),
  phone: z.string().min(1),
  text: z.string(),
});

export type Inquiry = z.infer<typeof InquirySchema>;
