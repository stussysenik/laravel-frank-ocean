import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command"
import {
  useJournalEntries,
  useProducts,
  useReleases,
} from "@/hooks/use-storefront-data"
import { startTransition, useEffect } from "react"
import { useNavigate } from "react-router-dom"

export function SearchDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const navigate = useNavigate()
  const { data: releases = [] } = useReleases()
  const { data: products = [] } = useProducts()
  const { data: entries = [] } = useJournalEntries()

  useEffect(() => {
    const handleKeydown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        onOpenChange(!open)
      }
    }

    window.addEventListener("keydown", handleKeydown)
    return () => window.removeEventListener("keydown", handleKeydown)
  }, [onOpenChange, open])

  const go = (href: string) => {
    startTransition(() => {
      navigate(href)
      onOpenChange(false)
    })
  }

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      className="border-white/10 bg-night text-white sm:max-w-2xl"
      title="Search the archive"
      description="Find music, products, and journal entries."
    >
      <CommandInput
        placeholder="Search releases, products, or journal..."
        className="text-base text-white placeholder:text-ink-300"
      />
      <CommandList className="max-h-[60vh]">
        <CommandEmpty>No matching release, object, or note.</CommandEmpty>
        <CommandGroup heading="Music">
          {releases.map((release) => (
            <CommandItem key={release.id} value={release.title} onSelect={() => go(`/music/${release.slug}`)}>
              {release.title}
              <CommandShortcut>{release.type}</CommandShortcut>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Shop">
          {products.map((product) => (
            <CommandItem key={product.id} value={product.title} onSelect={() => go(`/shop/${product.slug}`)}>
              {product.title}
              <CommandShortcut>{product.category}</CommandShortcut>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Journal">
          {entries.map((entry) => (
            <CommandItem key={entry.id} value={entry.title} onSelect={() => go(`/journal/${entry.slug}`)}>
              {entry.title}
              <CommandShortcut>{entry.category}</CommandShortcut>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  )
}
