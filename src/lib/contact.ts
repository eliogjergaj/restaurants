/**
 * Private contact channels. The restaurant's WhatsApp number and email address are
 * NEVER rendered on the page.
 *
 * WhatsApp:
 *   The number lives only in .env.local (VITE_WHATSAPP_NUMBER), which is not committed.
 *   At build time it is embedded base64-encoded and only decoded at the moment a guest
 *   taps a WhatsApp button, so it never appears as plain text in the source, the HTML or
 *   the JavaScript (which keeps it away from simple scrapers). Note: once WhatsApp opens,
 *   the guest's WhatsApp app naturally shows the chat it is sending to. No website can hide that.
 *
 * Email:
 *   Requests are delivered by Web3Forms (https://web3forms.com). The destination address
 *   is stored in your Web3Forms account, not in this code: the site only knows a public
 *   access key, set as VITE_WEB3FORMS_ACCESS_KEY in .env.local (see README).
 */

// Injected at build time from VITE_WHATSAPP_NUMBER in .env.local (never committed),
// already base64-encoded by vite.config.ts. The source code holds no phone number.
const WHATSAPP_ENCODED: string = __WHATSAPP_B64__

export const whatsappConfigured = WHATSAPP_ENCODED.length > 0

function whatsappNumber(): string {
  return atob(WHATSAPP_ENCODED)
}

export function whatsappUrl(text: string): string {
  return `https://wa.me/${whatsappNumber()}?text=${encodeURIComponent(text)}`
}

/**
 * Opens a WhatsApp chat with a prepared message. Must be called directly from a click
 * or submit handler so browsers allow the new tab. Falls back to same-tab navigation
 * when pop-ups are blocked.
 */
export function openWhatsApp(text: string): void {
  const url = whatsappUrl(text)
  const win = window.open(url, '_blank')
  if (win) win.opener = null
  else window.location.href = url
}

const WEB3FORMS_KEY = (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined)?.trim() || ''
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'

export const emailDeliveryConfigured = WEB3FORMS_KEY.length > 0

export type SendErrorCode = 'notConfigured' | 'offline' | 'failed'

export class SendError extends Error {
  readonly code: SendErrorCode
  constructor(code: SendErrorCode) {
    super(code)
    this.code = code
  }
}

export interface EmailPayload {
  subject: string
  /** The guest's email: replies from the restaurant's inbox go straight to the guest. */
  replyTo: string
  /** Label → value pairs shown in the email body, in order. */
  fields: Record<string, string>
}

/** Sends a message to the restaurant's private inbox through Web3Forms. */
export async function sendEmail({ subject, replyTo, fields }: EmailPayload): Promise<void> {
  if (!emailDeliveryConfigured) {
    if (import.meta.env.DEV) {
      console.warn('[La Tavola] Email delivery is not configured: set VITE_WEB3FORMS_ACCESS_KEY in .env.local')
    }
    throw new SendError('notConfigured')
  }
  if (typeof navigator !== 'undefined' && !navigator.onLine) throw new SendError('offline')

  let response: Response
  try {
    response = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject,
        from_name: 'La Tavola · Faqja e internetit',
        replyto: replyTo,
        botcheck: false,
        ...fields,
      }),
    })
  } catch {
    throw new SendError(navigator.onLine ? 'failed' : 'offline')
  }

  const result = (await response.json().catch(() => null)) as { success?: boolean } | null
  if (!response.ok || !result?.success) throw new SendError('failed')
}
