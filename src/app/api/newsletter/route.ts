import { NextResponse } from "next/server"
import { Resend } from "resend"

import { newsletterSchema } from "@/lib/validations/newsletter"

export const runtime = "nodejs"

export async function POST(request: Request) {
  let json: unknown
  try {
    json = await request.json()
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 })
  }

  const parsed = newsletterSchema.safeParse(json)
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Enter a valid email address." },
      { status: 400 }
    )
  }

  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.NEWSLETTER_TO_EMAIL ?? process.env.CONTACT_TO_EMAIL
  const from = process.env.RESEND_FROM_EMAIL

  if (!apiKey || !to || !from) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Newsletter is not configured yet. Set RESEND_API_KEY, RESEND_FROM_EMAIL, and NEWSLETTER_TO_EMAIL (or CONTACT_TO_EMAIL).",
      },
      { status: 503 }
    )
  }

  const resend = new Resend(apiKey)

  try {
    await resend.emails.send({
      from,
      to: [to],
      subject: "Ye'taza newsletter signup",
      text: `New subscriber: ${parsed.data.email}`,
    })
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to subscribe right now." },
      { status: 502 }
    )
  }

  return NextResponse.json({ ok: true })
}
