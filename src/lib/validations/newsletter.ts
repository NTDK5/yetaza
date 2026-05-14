import { z } from "zod"

export const newsletterSchema = z.object({
  email: z.email({ message: "Enter a valid email" }),
})

export type NewsletterInput = z.infer<typeof newsletterSchema>
