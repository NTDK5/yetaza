"use client"

import { useChat } from "@ai-sdk/react"
import { MessageCircle, Send, X } from "lucide-react"
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react"
import { DefaultChatTransport, type UIMessage } from "ai"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { QUICK_PROMPTS } from "@/lib/chat-knowledge"
import { siteConfig } from "@/lib/site"
import { cn } from "@/lib/utils"

const MAX_MESSAGES = 20
const ASSISTANT_UNAVAILABLE = `Assistant unavailable right now. Use the contact form or email ${siteConfig.contact.email}.`
const QUOTA_ERROR_MESSAGE =
  "The AI service is at capacity right now. Please wait a minute and try again, or use the contact form."

const chatTransport = new DefaultChatTransport({
  api: "/api/chat",
})

function getChatErrorKind(message: string): "config" | "quota" | "generic" {
  const lower = message.toLowerCase()
  if (
    lower.includes("503") ||
    lower.includes("not configured") ||
    lower.includes("assistant is not configured")
  ) {
    return "config"
  }
  if (
    lower.includes("quota") ||
    lower.includes("rate limit") ||
    lower.includes("resource_exhausted") ||
    lower.includes("exceeded your current quota")
  ) {
    return "quota"
  }
  return "generic"
}

function getMessageText(message: UIMessage): string {
  return message.parts
    .filter((part) => part.type === "text")
    .map((part) => part.text)
    .join("")
}

export function SiteChatWidget() {
  const titleId = useId()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const fabRef = useRef<HTMLButtonElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState("")
  const [errorKind, setErrorKind] = useState<"config" | "quota" | "generic" | null>(
    null
  )

  const { messages, sendMessage, status, error, clearError } = useChat({
    transport: chatTransport,
    onError: (chatError) => {
      setErrorKind(getChatErrorKind(chatError.message))
    },
  })

  const atMessageCap = messages.length >= MAX_MESSAGES
  const isBusy = status === "submitted" || status === "streaming"

  useEffect(() => {
    if (error) {
      setErrorKind(getChatErrorKind(error.message))
    }
  }, [error])

  useEffect(() => {
    const el = listRef.current
    if (!el) return
    el.scrollTop = el.scrollHeight
  }, [messages, status])

  const closeDialog = useCallback(() => {
    const dialog = dialogRef.current
    if (dialog?.open) {
      dialog.close()
    }
    setOpen(false)
    clearError()
    setErrorKind(null)
    fabRef.current?.focus()
  }, [clearError])

  const openDialog = useCallback(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (!dialog.open) dialog.showModal()
    setOpen(true)
    requestAnimationFrame(() => inputRef.current?.focus())
  }, [])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const onClose = () => setOpen(false)
    dialog.addEventListener("close", onClose)
    return () => dialog.removeEventListener("close", onClose)
  }, [])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        closeDialog()
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [open, closeDialog])

  async function handleSend(text: string) {
    const trimmed = text.trim()
    if (!trimmed || isBusy || atMessageCap) return

    setErrorKind(null)
    clearError()
    setInput("")
    await sendMessage({ text: trimmed })
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    void handleSend(input)
  }

  function onDialogKeyDown(event: ReactKeyboardEvent<HTMLDialogElement>) {
    if (event.key !== "Tab" || !dialogRef.current) return

    const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
    if (focusable.length === 0) return

    const first = focusable[0]
    const last = focusable[focusable.length - 1]

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  return (
    <>
      <button
        ref={fabRef}
        type="button"
        onClick={openDialog}
        aria-expanded={open}
        aria-controls={titleId}
        aria-haspopup="dialog"
        aria-label="Open Ye'taza assistant"
        className={cn(
          "fixed right-4 z-[60] flex size-14 items-center justify-center rounded-full border border-soil/15 bg-terracotta text-cream shadow-lg transition-transform outline-none",
          "bottom-20 md:bottom-6",
          "focus-visible:ring-3 focus-visible:ring-terracotta/50",
          "motion-safe:hover:scale-105 motion-safe:active:scale-95"
        )}
      >
        <MessageCircle className="size-6" aria-hidden />
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onKeyDown={onDialogKeyDown}
        onCancel={(event) => {
          event.preventDefault()
          closeDialog()
        }}
        className={cn(
          "fixed right-4 z-[60] m-0 hidden w-[min(100vw-2rem,380px)] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-soil/15 bg-cream p-0 text-soil shadow-2xl backdrop:bg-soil/40",
          "open:flex",
          "bottom-20 max-h-[min(85dvh,560px)] md:bottom-6",
          "motion-safe:open:animate-in motion-safe:open:fade-in motion-safe:open:zoom-in-95",
          "max-md:open:slide-in-from-bottom-4"
        )}
      >
        <header className="flex items-center justify-between gap-2 border-b border-soil/15 px-4 py-3">
          <div>
            <p
              id={titleId}
              className="font-display text-lg font-semibold tracking-wide text-soil"
            >
              Ye&apos;taza assistant
            </p>
            <p className="text-xs text-soil/70">FAQ · ordering · products</p>
          </div>
          <button
            type="button"
            onClick={closeDialog}
            aria-label="Close assistant"
            className="rounded-lg p-2 text-soil/80 transition-colors outline-none hover:bg-soil/5 focus-visible:ring-3 focus-visible:ring-terracotta/50"
          >
            <X className="size-4" aria-hidden />
          </button>
        </header>

        <div
          ref={listRef}
          role="log"
          aria-live="polite"
          aria-relevant="additions"
          className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-4 py-4"
        >
          {messages.length === 0 && (
            <p className="text-sm text-soil/75">
              Ask about products, ordering, or wholesale. I answer from Ye&apos;taza
              site information only.
            </p>
          )}

          {messages.map((message) => {
            const text = getMessageText(message)
            if (!text) return null
            const isUser = message.role === "user"

            return (
              <div
                key={message.id}
                className={cn(
                  "max-w-[92%] rounded-2xl px-3 py-2 text-sm leading-relaxed",
                  isUser
                    ? "ml-auto bg-terracotta text-cream"
                    : "mr-auto border border-soil/10 bg-white/80 text-soil"
                )}
              >
                <p className="whitespace-pre-wrap">{text}</p>
              </div>
            )
          })}

          {isBusy && (
            <p className="text-xs text-soil/60" aria-live="polite">
              Thinking…
            </p>
          )}

          {errorKind && (
            <p className="rounded-lg border border-soil/15 bg-white/70 px-3 py-2 text-sm text-soil">
              {errorKind === "config"
                ? ASSISTANT_UNAVAILABLE
                : errorKind === "quota"
                  ? QUOTA_ERROR_MESSAGE
                  : "Something went wrong. Please try again."}
            </p>
          )}

          {atMessageCap && (
            <p className="text-xs text-soil/70">
              Message limit reached for this session. Use the contact form to continue.
            </p>
          )}
        </div>

        <div className="border-t border-soil/15 px-4 py-3">
          <div className="mb-3 flex flex-wrap gap-2">
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                disabled={isBusy || atMessageCap}
                onClick={() => void handleSend(prompt)}
                className="rounded-full border border-soil/15 bg-white/60 px-3 py-1 text-xs text-soil transition-colors outline-none hover:bg-white focus-visible:ring-3 focus-visible:ring-terracotta/50 disabled:opacity-50"
              >
                {prompt}
              </button>
            ))}
          </div>

          <form onSubmit={onSubmit} className="flex gap-2">
            <Input
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask a question…"
              disabled={isBusy || atMessageCap}
              aria-label="Message"
              className="h-10 flex-1 border-soil/20 bg-white/80 text-soil placeholder:text-soil/50 focus-visible:ring-terracotta/40"
            />
            <Button
              type="submit"
              disabled={isBusy || atMessageCap || !input.trim()}
              aria-label="Send message"
              className="h-10 shrink-0 bg-terracotta px-3 text-cream hover:bg-terracotta/90 focus-visible:ring-terracotta/50"
            >
              <Send className="size-4" aria-hidden />
            </Button>
          </form>

          <p className="mt-3 text-[0.7rem] leading-snug text-soil/65">
            AI assistant; answers may be incomplete. For orders, use{" "}
            <a
              href="#contact"
              className="font-medium text-terracotta underline-offset-2 hover:underline"
              onClick={closeDialog}
            >
              Contact
            </a>{" "}
            or email {siteConfig.contact.email}.
          </p>
        </div>
      </dialog>
    </>
  )
}
