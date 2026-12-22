import { z } from 'zod';

export const SubmissionSchema = z.object({
  'e-mail': z.email(),
  name: z.string().min(1),
  surname: z.string().min(1),
  phone: z.string().min(1),
  courseId: z.union([z.number().int().positive(), z.string().regex(/^\d+$/)]),
  note: z.string(),
});

export const SubmissionListSchema = z.array(SubmissionSchema);

export type Submission = z.infer<typeof SubmissionSchema>;
