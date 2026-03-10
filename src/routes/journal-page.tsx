import {
  EmptyCollection,
  JournalTile,
  LoadingState,
  PageHero,
} from "@/components/site/primitives"
import { Input } from "@/components/ui/input"
import { useJournalEntries } from "@/hooks/use-storefront-data"
import { useDeferredValue, useState } from "react"

export function JournalPage() {
  const { data: entries = [], isLoading } = useJournalEntries()
  const [query, setQuery] = useState("")
  const deferredQuery = useDeferredValue(query)

  if (isLoading) {
    return <LoadingState label="Loading journal" />
  }

  const filtered = entries.filter((entry) =>
    `${entry.title} ${entry.excerpt} ${entry.category}`
      .toLowerCase()
      .includes(deferredQuery.toLowerCase())
  )

  return (
    <>
      <PageHero
        eyebrow="Journal"
        title="The editorial layer of the storefront."
        body="Use the journal for studio notes, soft-launch essays, campaign contact sheets, or anything that gives an era more meaning than a buy button alone."
        image={entries[0]?.image ?? "/images/artwork-1.jpg"}
        actions={
          <div className="w-full max-w-lg">
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search the archive"
              className="h-12 border-white/10 bg-white/5 text-white placeholder:text-ink-300"
            />
          </div>
        }
      />

      {filtered.length ? (
        <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((entry) => (
            <JournalTile key={entry.id} entry={entry} />
          ))}
        </section>
      ) : (
        <EmptyCollection
          title="No journal entries match."
          body="Search another keyword or add/edit content in the internal workspace."
          actionLabel="Open internals"
          actionTo="/internal"
        />
      )}
    </>
  )
}
