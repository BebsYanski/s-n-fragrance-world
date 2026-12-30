import { useSyncExternalStore } from 'react'
import { normaliseOfferCode, validateOfferCode, type ClaimReason } from './discounts'
import { today } from './pricing'

/**
 * A tiny persisted store for the visitor-offer code and banner dismissal.
 * Only the code string is stored in localStorage — no personal data.
 */
type State = { code: string | null; dismissed: string | null }

const CODE_KEY = 'sn-offer-code-v1'
const DISMISS_KEY = 'sn-offer-dismissed-v1'
const listeners = new Set<() => void>()

function read(key: string): string | null {
  try {
    return typeof localStorage !== 'undefined' ? localStorage.getItem(key) : null
  } catch {
    return null
  }
}

function write(key: string, value: string | null | undefined) {
  try {
    if (typeof localStorage === 'undefined') return
    if (value == null) localStorage.removeItem(key)
    else localStorage.setItem(key, value)
  } catch {
    /* storage unavailable — the offer still works for this visit */
  }
}

const storedCode = normaliseOfferCode(read(CODE_KEY)) || null
const validStoredCode = storedCode && validateOfferCode(storedCode).ok ? storedCode : null
if (storedCode && !validStoredCode) write(CODE_KEY, null)

let state: State = {
  code: validStoredCode,
  dismissed: read(DISMISS_KEY),
}

function set(next: Partial<State>) {
  state = { ...state, ...next }
  if ('code' in next) write(CODE_KEY, next.code)
  if ('dismissed' in next) write(DISMISS_KEY, next.dismissed)
  listeners.forEach((l) => l())
}

export const offer = {
  /** Try to claim a code. Returns the active campaign or a reason it was rejected. */
  claim(raw: string, on = today()): { ok: true; code: string } | { ok: false; reason: ClaimReason } {
    const check = validateOfferCode(raw, on)
    if (!check.ok) return check
    set({ code: check.discount.code })
    return { ok: true, code: check.discount.code }
  },
  /** Claim a code supplied in the URL (e.g. ?offer=CODE). */
  claimFromSearch(search: string, on = today()) {
    const params = new URLSearchParams(search)
    const raw = params.get('offer') ?? params.get('discount')
    if (!raw) return null
    const result = offer.claim(raw, on)
    return result.ok ? result.code : null
  },
  clear() {
    set({ code: null })
  },
  dismiss(campaignId: string) {
    set({ dismissed: campaignId })
  },
  resetDismissal() {
    set({ dismissed: null })
  },
}

const subscribe = (cb: () => void) => {
  listeners.add(cb)
  return () => {
    listeners.delete(cb)
  }
}

export function useOffer() {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => state,
  )
}
