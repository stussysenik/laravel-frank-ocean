import {
  EmptyCollection,
  JournalTile,
  LoadingState,
  MetricCard,
  PageHero,
  ProductTile,
  ReleaseTile,
  SectionHeading,
} from "@/components/site/primitives"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  useArtistProfile,
  useHomeContent,
  useJournalEntries,
  useProducts,
  useReleases,
} from "@/hooks/use-storefront-data"
import { formatNumber } from "@/lib/format"
import { ArrowRight } from "lucide-react"
import { useState } from "react"
import { Link } from "react-router-dom"
import { toast } from "sonner"

export function HomePage() {
  const { data: artist } = useArtistProfile()
  const { data: homeContent, isLoading: homeLoading } = useHomeContent()
  const { data: releases = [], isLoading: releasesLoading } = useReleases()
  const { data: products = [], isLoading: productsLoading } = useProducts()
  const { data: entries = [], isLoading: journalLoading } = useJournalEntries()
  const [waitlistEmail, setWaitlistEmail] = useState("")

  if (homeLoading || releasesLoading || productsLoading || journalLoading || !artist || !homeContent) {
    return <LoadingState label="Loading storefront package" />
  }

  const heroRelease = releases.find((release) => release.slug === homeContent.heroSlot.entitySlug)
  const featureReleases = releases.slice(0, 2)
  const featureProducts = products.filter((product) => product.featured).slice(0, 3)
  const featureEntries = entries.slice(0, 3)

  return (
    <>
      <PageHero
        eyebrow={homeContent.heroSlot.eyebrow}
        title={homeContent.heroSlot.headline}
        body={`${homeContent.heroSlot.body} ${artist.statement}`}
        image={heroRelease?.heroImage ?? artist.heroMedia[0]}
        actions={
          <div className="flex flex-wrap gap-3">
            <Button asChild className="bg-white text-night hover:bg-white/90">
              <Link to={homeContent.heroSlot.ctaHref}>
                {homeContent.heroSlot.ctaLabel}
                <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="outline" className="border-white/15 bg-white/5 text-white hover:bg-white/10">
              <Link to="/shop">Open the shop</Link>
            </Button>
          </div>
        }
      />

      <section className="grid gap-4 md:grid-cols-3">
        <MetricCard
          label="Live releases"
          value={formatNumber(releases.length)}
          detail="Album pages, single rollouts, and upcoming release templates all share one schema."
        />
        <MetricCard
          label="Shop modules"
          value={formatNumber(products.length)}
          detail="Vinyl, apparel, print, and archive objects ship through the same cart and checkout system."
        />
        <MetricCard
          label="Editorial notes"
          value={formatNumber(entries.length)}
          detail="Journal pieces sit beside products and releases so an era can feel like a world, not a list."
        />
      </section>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="Featured worlds"
          title="The homepage rotates releases, objects, and essays as equal signals."
          body="These cards are controlled by internal feature slots, not hardcoded layout decisions."
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {homeContent.featureSlots.map((slot) => (
            <Link
              key={slot.id}
              to={slot.ctaHref}
              className="rounded-[28px] border border-white/10 bg-white/5 p-7 transition duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.07]"
            >
              <p className="text-[0.68rem] uppercase tracking-[0.32em] text-ink-300">{slot.eyebrow}</p>
              <h3 className="mt-5 font-display text-3xl text-white">{slot.headline}</h3>
              <p className="mt-3 text-sm leading-7 text-ink-200">{slot.body}</p>
              <p className="mt-10 inline-flex items-center gap-2 text-sm uppercase tracking-[0.24em] text-ink-100">
                {slot.ctaLabel}
                <ArrowRight className="size-4" />
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="Music"
          title="Discography routes hold context, credits, and commerce."
          body="Release pages are editorial-first. Streaming links, tracklists, supporting merch, and era notes live in the same template."
          actionLabel="View all releases"
          actionTo="/music"
        />
        <div className="grid gap-5 lg:grid-cols-2">
          {featureReleases.map((release) => (
            <ReleaseTile key={release.id} release={release} />
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="Shop"
          title="Merch, media objects, and collectible formats."
          body="The storefront treats products like era artifacts rather than anonymous cards."
          actionLabel="Open catalog"
          actionTo="/shop"
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {featureProducts.map((product) => (
            <ProductTile key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="Journal"
          title="Editorial posts keep the storefront musical, not just transactional."
          body="Use journal entries for studio notes, photo essays, launch rituals, or release context."
          actionLabel="Read the archive"
          actionTo="/journal"
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {featureEntries.map((entry) => (
            <JournalTile key={entry.id} entry={entry} />
          ))}
        </div>
      </section>

      <section className="grid gap-6 rounded-[32px] border border-white/10 bg-white/[0.04] p-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
        <div>
          <p className="text-[0.68rem] uppercase tracking-[0.38em] text-ink-300">Waitlist capture</p>
          <h2 className="mt-4 font-display text-4xl text-white">No analytics-heavy bloat. Just meaningful signals.</h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-ink-200">
            Newsletter and waitlist capture still belong in the package. This implementation stores nothing remotely,
            but the surface is production-shaped and ready for a later provider.
          </p>
        </div>
        <form
          className="grid gap-3"
          onSubmit={(event) => {
            event.preventDefault()

            if (!waitlistEmail) {
              toast.error("Enter an email for the drop list.")
              return
            }

            toast.success(`Added ${waitlistEmail} to the waitlist.`)
            setWaitlistEmail("")
          }}
        >
          <Input
            type="email"
            value={waitlistEmail}
            onChange={(event) => setWaitlistEmail(event.target.value)}
            placeholder="Email for the next signal"
            className="h-12 border-white/10 bg-white/5 text-white placeholder:text-ink-300"
          />
          <Button type="submit" className="h-12 bg-white text-night hover:bg-white/90">
            Join the waitlist
          </Button>
        </form>
      </section>

      {!featureProducts.length ? (
        <EmptyCollection
          title="No products are currently featured."
          body="Internal merch flags drive what appears on the flagship surface."
          actionLabel="Go to internal"
          actionTo="/internal"
        />
      ) : null}
    </>
  )
}
