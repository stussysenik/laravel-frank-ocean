import { EmptyCollection, LoadingState } from "@/components/site/primitives"
import { Button } from "@/components/ui/button"
import { useJournalEntry } from "@/hooks/use-storefront-data"
import { formatDate } from "@/lib/format"
import { ArrowRight } from "lucide-react"
import { Link, useParams } from "react-router-dom"

export function JournalEntryPage() {
  const { slug = "" } = useParams()
  const { data: entry, isLoading } = useJournalEntry(slug)

  if (isLoading) {
    return <LoadingState label="Loading journal entry" />
  }

  if (!entry) {
    return (
      <EmptyCollection
        title="Journal entry not found."
        body="This route is ready for editorial detail pages, but the requested entry does not exist."
        actionLabel="Back to journal"
        actionTo="/journal"
      />
    )
  }

  return (
    <article className="mx-auto grid max-w-4xl gap-10">
      <header className="space-y-5 text-center">
        <p className="text-[0.7rem] uppercase tracking-[0.42em] text-ink-300">
          {entry.category} / {formatDate(entry.publishedAt)}
        </p>
        <h1 className="font-display text-5xl tracking-[-0.04em] text-white md:text-6xl">
          {entry.title}
        </h1>
        <p className="mx-auto max-w-3xl text-lg leading-8 text-ink-200">{entry.excerpt}</p>
      </header>

      <div className="overflow-hidden rounded-[32px] border border-white/10">
        <img src={entry.image} alt={entry.title} className="h-full w-full object-cover" />
      </div>

      <div className="grid gap-7 rounded-[32px] border border-white/10 bg-white/5 p-8">
        {entry.content.map((paragraph) => (
          <p key={paragraph} className="text-base leading-8 text-ink-100">
            {paragraph}
          </p>
        ))}
      </div>

      {entry.relatedReleaseSlug ? (
        <div className="flex justify-center">
          <Button asChild className="bg-white text-night hover:bg-white/90">
            <Link to={`/music/${entry.relatedReleaseSlug}`}>
              Open related release
              <ArrowRight />
            </Link>
          </Button>
        </div>
      ) : null}
    </article>
  )
}
