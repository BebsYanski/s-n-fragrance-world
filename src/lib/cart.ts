import { useSyncExternalStore } from 'react'
import { SIZES, getProduct, type SizeMl } from '../data/catalog'
import type { CartLine } from './pricing'

/**
 * A tiny order-selection store, persisted to localStorage.
 * The order is not an e-commerce checkout: it is a selection that is turned
 * into a WhatsApp message on the order-review page.
 */

type State = { lines: CartLine[]; open: boolean; lastAdded: number }

const KEY = 'sn-order-v1'
const MAX_QTY = 99
const listeners = new Set<() => void>()

function sanitise(input: unknown): CartLine[] {
  if (!Array.isArray(input)) return []
  const sizes = new Set(SIZES.map((s) => s.ml as number))
  const out: CartLine[] = []
  for (const raw of input) {
    if (!raw || typeof raw !== 'object') continue
    const { productId, ml, qty } = raw as Record<string, unknown>
    if (typeof productId !== 'string' || !getProduct(productId)) continue
    if (typeof ml !== 'number' || !sizes.has(ml)) continue
    if (typeof qty !== 'number' || !Number.isFinite(qty) || qty < 1) continue
    out.push({ productId, ml: ml as SizeMl, qty: Math.min(MAX_QTY, Math.floor(qty)) })
  }
  return out
}

function load(): CartLine[] {
  try {
    const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(KEY) : null
    return raw ? sanitise(JSON.parse(raw)) : []
  } catch {
    return []
  }
}

let state: State = { lines: load(), open: false, lastAdded: 0 }

function set(next: Partial<State>) {
  state = { ...state, ...next }
  try {
    localStorage.setItem(KEY, JSON.stringify(state.lines))
  } catch {
    /* storage unavailable (private mode, quota) — the order still works for this visit */
  }
  listeners.forEach((l) => l())
}

export const cart = {
  add(productId: string, ml: SizeMl, qty = 1) {
    const existing = state.lines.find((l) => l.productId === productId && l.ml === ml)
    const lines = existing
      ? state.lines.map((l) => (l === existing ? { ...l, qty: Math.min(MAX_QTY, l.qty + qty) } : l))
      : [...state.lines, { productId, ml, qty: Math.min(MAX_QTY, Math.max(1, qty)) }]
    set({ lines, open: true, lastAdded: Date.now() })
  },
  setQty(productId: string, ml: SizeMl, qty: number) {
    const n = Math.min(MAX_QTY, Math.floor(qty))
    const lines =
      n <= 0
        ? state.lines.filter((l) => !(l.productId === productId && l.ml === ml))
        : state.lines.map((l) => (l.productId === productId && l.ml === ml ? { ...l, qty: n } : l))
    set({ lines })
  },
  remove(productId: string, ml: SizeMl) {
    this.setQty(productId, ml, 0)
  },
  clear() {
    set({ lines: [] })
  },
  open() {
    set({ open: true })
  },
  close() {
    set({ open: false })
  },
}

const subscribe = (cb: () => void) => {
  listeners.add(cb)
  return () => {
    listeners.delete(cb)
  }
}

export function useCart() {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => state,
  )
}
