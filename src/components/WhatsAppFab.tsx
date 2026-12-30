import { MessageCircle } from 'lucide-react'
import { siteConfig } from '../data/config'
import { quickMessage } from '../lib/whatsapp'

/**
 * Persistent WhatsApp action. Stays out of the way of the mobile order bars
 * (raised on small screens when a bar is present) and the open cart drawer.
 */
export function WhatsAppFab({ raised = false, hidden = false }: { raised?: boolean; hidden?: boolean }) {
  if (hidden) return null
  const offset = raised
    ? 'bottom-[calc(88px+env(safe-area-inset-bottom))] md:bottom-6'
    : 'bottom-[calc(1.25rem+env(safe-area-inset-bottom))] sm:bottom-6'
  return (
    <a
      href={quickMessage('I have a question about your fragrances.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${siteConfig.name} on WhatsApp`}
      title="Chat with us on WhatsApp"
      className={`whatsapp-fab fixed right-4 z-30 inline-flex h-12 w-12 items-center justify-center gap-2 rounded-full bg-whatsapp text-white sm:right-6 sm:w-auto sm:px-5 ${offset}`}
    >
      <span className="whatsapp-fab-ring" aria-hidden />
      <MessageCircle className="relative size-5 shrink-0" aria-hidden />
      <span className="relative hidden text-[11px] font-medium uppercase tracking-[0.16em] sm:inline">WhatsApp</span>
    </a>
  )
}
