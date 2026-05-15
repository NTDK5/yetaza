import { z } from "zod"

const textPartSchema = z.object({
  type: z.literal("text"),
  text: z.string().max(800),
})

const messagePartSchema = z.union([
  textPartSchema,
  z
    .object({
      type: z.string(),
    })
    .passthrough(),
])

export const chatMessageSchema = z
  .object({
    id: z.string().optional(),
    role: z.enum(["user", "assistant"]),
    parts: z.array(messagePartSchema).min(1),
  })
  .superRefine((message, ctx) => {
    const textLength = message.parts
      .filter((part): part is z.infer<typeof textPartSchema> => part.type === "text")
      .reduce((sum, part) => sum + part.text.length, 0)

    if (textLength > 800) {
      ctx.addIssue({
        code: "custom",
        message: "Message text must be 800 characters or fewer.",
        path: ["parts"],
      })
    }
  })

export const chatRequestSchema = z.object({
  messages: z.array(chatMessageSchema).min(1).max(20),
})

export type ChatRequestInput = z.infer<typeof chatRequestSchema>
