import {
  EmptyCollection,
  LoadingState,
  PageHero,
  ReleaseTile,
} from "@/components/site/primitives"
import { Button } from "@/components/ui/button"
import { useReleases } from "@/hooks/use-storefront-data"
import { useState } from "react"

const filters = ["All", "Album", "Single", "EP"] as const

export function MusicPage() {
  const { data: releases = [], isLoading } = useReleases()
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>("All")

  if (isLoading) {
    return <LoadingState label="Loading releases" />
  }

  const filtered =
    activeFilter === "All"
      ? releases
      : releases.filter((release) => release.type === activeFilter)

  return (
    <>
      <PageHero
        eyebrow="Discography"
        title="Every era gets its own room."
        body="Release pages carry the music, the objects around it, and the context that makes an artist storefront feel authored."
        image={releases[0]?.heroImage ?? "/images/hero-interview.jpg"}
        actions={
          <div className="flex flex-wrap gap-3">
            {filters.map((filter) => (
              <Button
                key={filter}
                type="button"
                variant="outline"
                className={activeFilter === filter ? "border-white bg-white text-night" : "border-white/15 bg-white/5 text-white"}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </Button>
            ))}
          </div>
        }
      />

      {filtered.length ? (
        <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((release) => (
            <ReleaseTile key={release.id} release={release} />
          ))}
        </section>
      ) : (
        <EmptyCollection
          title="No releases match that filter."
          body="Reset the filter or update release types in the internal workspace."
          actionLabel="Open internals"
          actionTo="/internal"
        />
      )}
    </>
  )
}
