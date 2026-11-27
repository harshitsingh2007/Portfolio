import { z } from 'zod';

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter at least 2 characters for your name.')
    .max(80, 'Name must be 80 characters or fewer.'),
  email: z
    .string()
    .trim()
    .email('Enter an email address in the format you@example.com.')
    .max(120, 'Email must be 120 characters or fewer.'),
  subject: z
    .string()
    .trim()
    .max(120, 'Subject must be 120 characters or fewer.')
    .optional(),
  message: z
    .string()
    .trim()
    .min(10, 'Please share a bit more detail (at least 10 characters).')
    .max(2000, 'Message must be 2000 characters or fewer.'),
  // Honeypot spam trap — real users never fill this field
  website: z.string().max(0, 'Invalid submission.').optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
