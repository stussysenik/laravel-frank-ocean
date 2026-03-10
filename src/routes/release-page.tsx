import {
  EmptyCollection,
  InventoryBadge,
  LoadingState,
  ProductTile,
} from "@/components/site/primitives"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useProducts, useRelease } from "@/hooks/use-storefront-data"
import { ArrowUpRight } from "lucide-react"
import { Link, useParams } from "react-router-dom"

export function ReleasePage() {
  const { slug = "" } = useParams()
  const { data: release, isLoading } = useRelease(slug)
  const { data: products = [], isLoading: productsLoading } = useProducts()

  if (isLoading || productsLoading) {
    return <LoadingState label="Loading release" />
  }

  if (!release) {
    return (
      <EmptyCollection
        title="Release not found."
        body="This route is ready for deep-linked albums and singles, but the requested release slug does not exist."
        actionLabel="Back to music"
        actionTo="/music"
      />
    )
  }

  const relatedProducts = products.filter((product) =>
    release.relatedProductSlugs.includes(product.slug)
  )

  return (
    <>
      <section className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
        <div className="overflow-hidden rounded-[32px] border border-white/10">
          <img src={release.coverImage} alt={release.title} className="h-full w-full object-cover" />
        </div>
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-[0.7rem] uppercase tracking-[0.42em] text-ink-300">{release.era}</p>
            <InventoryBadge state={release.status === "Out now" ? "in-stock" : "preorder"} />
          </div>
          <h1 className="font-display text-5xl tracking-[-0.04em] text-white md:text-7xl">
            {release.title}
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-ink-200">{release.description}</p>
          <div className="flex flex-wrap gap-3">
            {release.streamingLinks.map((link) => (
              <Button
                key={link.label}
                asChild
                variant="outline"
                className="border-white/15 bg-white/5 text-white hover:bg-white/10"
              >
                <a href={link.url} target="_blank" rel="noreferrer">
                  {link.label}
                  <ArrowUpRight />
                </a>
              </Button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {release.mood.map((mood) => (
              <span
                key={mood}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.28em] text-ink-100"
              >
                {mood}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
        <Card className="border-white/10 bg-white/5 text-white">
          <CardHeader>
            <CardTitle className="font-display text-3xl">Tracklist</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {release.tracks.map((track, index) => (
              <div
                key={track.id}
                className="grid gap-4 rounded-[22px] border border-white/10 bg-black/20 p-4 md:grid-cols-[40px_1fr_auto]"
              >
                <p className="text-sm text-ink-300">{String(index + 1).padStart(2, "0")}</p>
                <div>
                  <p className="text-lg text-white">
                    {track.title}
                    {track.explicit ? (
                      <span className="ml-2 rounded bg-white/10 px-2 py-0.5 text-xs text-ink-100">E</span>
                    ) : null}
                  </p>
                  {track.lyricsSnippet ? (
                    <p className="mt-2 text-sm leading-7 text-ink-200">{track.lyricsSnippet}</p>
                  ) : null}
                </div>
                <p className="text-sm text-ink-300">{track.duration}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="border-white/10 bg-white/5 text-white">
            <CardHeader>
              <CardTitle className="font-display text-3xl">Credits</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {release.credits.map((credit) => (
                <div key={`${credit.role}-${credit.name}`} className="flex items-center justify-between gap-4 border-b border-white/10 pb-4 last:border-b-0 last:pb-0">
                  <span className="text-sm uppercase tracking-[0.24em] text-ink-300">{credit.role}</span>
                  <span className="text-white">{credit.name}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-white/10 bg-white/5 text-white">
            <CardHeader>
              <CardTitle className="font-display text-3xl">Release note</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-7 text-ink-200">{release.highlight}</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="space-y-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[0.68rem] uppercase tracking-[0.38em] text-ink-300">Related objects</p>
            <h2 className="mt-4 font-display text-4xl text-white">Merch tied to this era.</h2>
          </div>
          <Button asChild variant="outline" className="border-white/15 bg-white/5 text-white hover:bg-white/10">
            <Link to="/shop">Browse catalog</Link>
          </Button>
        </div>

        {relatedProducts.length ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {relatedProducts.map((product) => (
              <ProductTile key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <EmptyCollection
            title="No linked products yet."
            body="Use the internal merch editor to connect products back to this release."
            actionLabel="Open internals"
            actionTo="/internal"
          />
        )}
      </section>
    </>
  )
}
