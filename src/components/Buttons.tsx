import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { MessageCircle } from 'lucide-react'
import { buttonClass, type ButtonSize, type ButtonVariant } from '../lib/buttonStyles'

export function Button({
  variant = 'gold',
  size = 'md',
  className = '',
  type = 'button',
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant; size?: ButtonSize }) {
  return <button type={type} className={`${buttonClass(variant, size)} ${className}`} {...rest} />
}

/** Opens WhatsApp in a new tab with a prefilled message. */
export function WhatsAppLink({
  href,
  children,
  size = 'md',
  className = '',
  variant = 'whatsapp',
}: {
  href: string
  children: ReactNode
  size?: ButtonSize
  className?: string
  variant?: ButtonVariant
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`${buttonClass(variant, size)} ${className}`}>
      <MessageCircle className="size-4" aria-hidden />
      {children}
    </a>
  )
}
