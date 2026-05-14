import { z } from "zod"

export const contactSubjects = [
  "general",
  "wholesale",
  "press",
  "other",
] as const

export const contactSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required").max(80),
  lastName: z.string().trim().min(1, "Last name is required").max(80),
  email: z.email({ message: "Enter a valid email" }),
  phone: z.string().trim().min(6, "Phone number looks too short").max(40),
  subject: z.enum(contactSubjects),
  message: z.string().trim().min(8, "Tell us a bit more").max(4000),
})

export type ContactInput = z.infer<typeof contactSchema>
