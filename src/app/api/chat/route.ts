import { createHash } from "node:crypto"

import { google } from "@ai-sdk/google"
import { convertToModelMessages, streamText, type UIMessage } from "ai"
import { NextResponse } from "next/server"

import { checkChatRateLimit, getClientIp } from "@/lib/chat-rate-limit"
import { buildChatSystemPrompt } from "@/lib/chat-system-prompt"
import { chatRequestSchema } from "@/lib/validations/chat"

export const runtime = "nodejs"
export const maxDuration = 30

function logChatRequest(ip: string) {
  if (process.env.NODE_ENV === "production") {
    const hashed = createHash("sha256").update(ip).digest("hex").slice(0, 12)
    console.info(`[chat] ${new Date().toISOString()} ip=${hashed}`)
  }
}

export async function POST(request: Request) {
  const rate = checkChatRateLimit(getClientIp(request))
  if (!rate.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many messages. Please wait a minute and try again." },
      { status: 429 }
    )
  }

  let json: unknown
  try {
    json = await request.json()
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 })
  }

  const parsed = chatRequestSchema.safeParse(json)
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Invalid chat messages." },
      { status: 400 }
    )
  }

  const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY
  if (!apiKey) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Chat assistant is not configured yet. Set GOOGLE_GENERATIVE_AI_API_KEY.",
      },
      { status: 503 }
    )
  }

  logChatRequest(getClientIp(request))

  const messages = parsed.data.messages as Omit<UIMessage, "id">[]
  const modelMessages = await convertToModelMessages(messages)

  const modelId =
    process.env.CHAT_MODEL?.trim() || "gemini-2.0-flash-lite"

  const result = streamText({
    model: google(modelId),
    system: buildChatSystemPrompt(),
    messages: modelMessages,
  })

  return result.toUIMessageStreamResponse()
}
