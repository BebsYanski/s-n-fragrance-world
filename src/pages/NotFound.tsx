import { Link } from 'react-router-dom'
import { PageShell } from '../components/PageShell'
import { buttonClass } from '../lib/buttonStyles'
import { usePageMeta } from '../lib/seo'

export default function NotFound({
  title = 'Page not found',
  message = "The page you were looking for doesn't exist or may have moved. Let's get you back to the fragrances.",
}: {
  title?: string
  message?: string
}) {
  usePageMeta(title, message)
  return (
    <PageShell>
      <section className="mx-auto max-w-2xl px-5 py-24 text-center sm:px-6 lg:py-36">
        <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-gold-deep">404</p>
        <h1 className="mt-4 font-serif text-5xl font-medium leading-tight sm:text-6xl">{title}</h1>
        <p className="mx-auto mt-6 max-w-lg text-[17px] leading-relaxed text-body">{message}</p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/shop" className={buttonClass('ink', 'lg')}>
            Shop fragrances
          </Link>
          <Link to="/" className={buttonClass('outline-dark', 'lg')}>
            Back to home
          </Link>
        </div>
      </section>
    </PageShell>
  )
}
