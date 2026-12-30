import { motion, useReducedMotion, useScroll } from 'framer-motion'

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const reduceMotion = useReducedMotion()

  if (reduceMotion) return null

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-gold-deep via-gold to-gold-soft"
      style={{ scaleX: scrollYProgress, transformOrigin: '0% 50%' }}
    />
  )
}
