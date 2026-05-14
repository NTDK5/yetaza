import { NextResponse } from "next/server"
import { Resend } from "resend"

import { contactSchema } from "@/lib/validations/contact"

export const runtime = "nodejs"

export async function POST(request: Request) {
  let json: unknown
  try {
    json = await request.json()
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 })
  }

  const parsed = contactSchema.safeParse(json)
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Please check the form fields." },
      { status: 400 }
    )
  }

  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_TO_EMAIL
  const from = process.env.RESEND_FROM_EMAIL

  if (!apiKey || !to || !from) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Email is not configured yet. Set RESEND_API_KEY, CONTACT_TO_EMAIL, and RESEND_FROM_EMAIL.",
      },
      { status: 503 }
    )
  }

  const data = parsed.data
  const lines = [
    `Subject: ${data.subject}`,
    `Name: ${data.firstName} ${data.lastName}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    "",
    data.message,
  ]

  const resend = new Resend(apiKey)

  try {
    await resend.emails.send({
      from,
      to: [to],
      replyTo: data.email,
      subject: `Ye'taza contact · ${data.subject}`,
      text: lines.join("\n"),
    })
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to send email right now." },
      { status: 502 }
    )
  }

  return NextResponse.json({ ok: true })
}
