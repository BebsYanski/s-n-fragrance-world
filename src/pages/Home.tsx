import { PageShell } from '../components/PageShell'
import { DEFAULT_DESCRIPTION, HOME_TITLE, usePageMeta } from '../lib/seo'
import { Hero } from './home/Hero'
import { Welcome } from './home/Welcome'
import { CollectionsRow } from './home/CollectionsRow'
import { Featured } from './home/Featured'
import { WhyUs } from './home/WhyUs'
import { OffersBand } from './home/OffersBand'
import { Story } from './home/Story'
import { CustomBlendsTeaser } from './home/CustomBlendsTeaser'
import { FoundersTeaser } from './home/FoundersTeaser'
import { WholesaleTeaser } from './home/WholesaleTeaser'
import { Testimonials } from './home/Testimonials'
import { FinalCta } from './home/FinalCta'

export default function Home() {
  usePageMeta(HOME_TITLE, DEFAULT_DESCRIPTION, { isHome: true })
  return (
    <PageShell>
      <Hero />
      <Welcome />
      <CollectionsRow />
      <Featured count={4} />
      <WhyUs />
      <OffersBand />
      <Story />
      <CustomBlendsTeaser />
      <FoundersTeaser />
      <WholesaleTeaser />
      <Testimonials />
      <FinalCta />
    </PageShell>
  )
}
