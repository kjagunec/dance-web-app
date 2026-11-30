import { z } from 'zod';

export const CourseSchema = z.object({
  id: z.union([z.number(), z.string()]),
  title: z.string(),
  description: z.string(),
  time: z.string(),
  date: z.string(),
  location: z.string(),
  price: z.union([z.number(), z.string()]),
});

export const CourseListSchema = z.array(CourseSchema);

export type Course = z.infer<typeof CourseSchema>;
