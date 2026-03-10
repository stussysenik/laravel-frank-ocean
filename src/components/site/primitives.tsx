import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { formatCurrency, formatDate } from "@/lib/format"
import type {
  InventoryState,
  JournalEntry,
  Product,
  Release,
} from "@/types/domain"
import {
  ArrowRight,
  Music4,
  Package2,
  Sparkles,
} from "lucide-react"
import { Link } from "react-router-dom"

const inventoryStateClasses: Record<InventoryState, string> = {
  "in-stock": "bg-emerald-500/10 text-emerald-200 border-emerald-400/30",
  limited: "bg-amber-500/10 text-amber-200 border-amber-400/30",
  preorder: "bg-sky-500/10 text-sky-200 border-sky-400/30",
  "sold-out": "bg-zinc-500/10 text-zinc-300 border-zinc-400/30",
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  actionLabel,
  actionTo,
}: {
  eyebrow: string
  title: string
  body: string
  actionLabel?: string
  actionTo?: string
}) {
  return (
    <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl space-y-3">
        <p className="text-[0.68rem] uppercase tracking-[0.42em] text-ink-300">
          {eyebrow}
        </p>
        <h2 className="font-display text-3xl tracking-tight text-white md:text-5xl">
          {title}
        </h2>
        <p className="max-w-xl text-base leading-7 text-ink-200">{body}</p>
      </div>
      {actionLabel && actionTo ? (
        <Button asChild variant="outline" className="border-white/15 bg-white/5 text-white">
          <Link to={actionTo}>
            {actionLabel}
            <ArrowRight />
          </Link>
        </Button>
      ) : null}
    </div>
  )
}

export function MetricCard({
  label,
  value,
  detail,
}: {
  label: string
  value: string
  detail: string
}) {
  return (
    <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
      <CardHeader className="gap-3">
        <CardDescription className="text-[0.72rem] uppercase tracking-[0.32em] text-ink-300">
          {label}
        </CardDescription>
        <CardTitle className="font-display text-3xl font-medium">{value}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-6 text-ink-200">{detail}</p>
      </CardContent>
    </Card>
  )
}

export function InventoryBadge({ state }: { state: InventoryState }) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "border uppercase tracking-[0.28em]",
        inventoryStateClasses[state]
      )}
    >
      {state.replace("-", " ")}
    </Badge>
  )
}

export function ReleaseTile({ release }: { release: Release }) {
  return (
    <Link
      to={`/music/${release.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-white/10 bg-white/5 transition duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.07]"
    >
      <div className="aspect-[4/4.8] overflow-hidden">
        <img
          src={release.coverImage}
          alt={release.title}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6 text-white">
        <div className="flex items-center justify-between gap-4">
          <p className="text-[0.68rem] uppercase tracking-[0.32em] text-ink-300">
            {release.type} / {release.year}
          </p>
          <Badge variant="outline" className="border-white/20 bg-white/5 text-ink-100">
            {release.status}
          </Badge>
        </div>
        <div>
          <h3 className="font-display text-3xl tracking-tight">{release.title}</h3>
          <p className="mt-2 text-sm uppercase tracking-[0.28em] text-ink-300">
            {release.era}
          </p>
        </div>
        <p className="text-sm leading-7 text-ink-200">{release.description}</p>
        <div className="mt-auto flex items-center gap-2 text-sm text-ink-100">
          <Music4 className="size-4" />
          {release.tracks.length} tracks in this world
        </div>
      </div>
    </Link>
  )
}

export function ProductTile({ product }: { product: Product }) {
  return (
    <Link
      to={`/shop/${product.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-white/10 bg-white/5 transition duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.07]"
    >
      <div className="aspect-[4/4.5] overflow-hidden">
        <img
          src={product.heroImage}
          alt={product.title}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6 text-white">
        <div className="flex items-center justify-between gap-4">
          <p className="text-[0.68rem] uppercase tracking-[0.32em] text-ink-300">
            {product.collection}
          </p>
          <InventoryBadge state={product.inventoryState} />
        </div>
        <div>
          <h3 className="font-display text-2xl tracking-tight">{product.title}</h3>
          <p className="mt-2 text-sm text-ink-200">{product.description}</p>
        </div>
        <div className="mt-auto flex items-center justify-between gap-3">
          <p className="text-xl text-white">{formatCurrency(product.price)}</p>
          <div className="inline-flex items-center gap-2 text-sm text-ink-100">
            <Package2 className="size-4" />
            {product.variants.length} options
          </div>
        </div>
      </div>
    </Link>
  )
}

export function JournalTile({ entry }: { entry: JournalEntry }) {
  return (
    <Link
      to={`/journal/${entry.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-white/10 bg-white/5 transition duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.07]"
    >
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={entry.image}
          alt={entry.title}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6 text-white">
        <div className="flex items-center justify-between gap-4">
          <p className="text-[0.68rem] uppercase tracking-[0.32em] text-ink-300">
            {entry.category}
          </p>
          <p className="text-sm text-ink-300">{formatDate(entry.publishedAt)}</p>
        </div>
        <div>
          <h3 className="font-display text-2xl tracking-tight">{entry.title}</h3>
          <p className="mt-2 text-sm leading-7 text-ink-200">{entry.excerpt}</p>
        </div>
      </div>
    </Link>
  )
}

export function EmptyCollection({
  title,
  body,
  actionLabel,
  actionTo,
}: {
  title: string
  body: string
  actionLabel?: string
  actionTo?: string
}) {
  return (
    <div className="rounded-[28px] border border-dashed border-white/15 bg-white/5 p-10 text-center text-white">
      <div className="mx-auto flex size-14 items-center justify-center rounded-full border border-white/15 bg-white/5">
        <Sparkles className="size-5 text-ink-100" />
      </div>
      <h2 className="mt-5 font-display text-3xl">{title}</h2>
      <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-ink-200">{body}</p>
      {actionLabel && actionTo ? (
        <Button asChild className="mt-6 bg-white text-night hover:bg-white/90">
          <Link to={actionTo}>{actionLabel}</Link>
        </Button>
      ) : null}
    </div>
  )
}

export function QuantityStepper({
  value,
  onChange,
  className,
}: {
  value: number
  onChange: (nextValue: number) => void
  className?: string
}) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-3 py-2",
        className
      )}
    >
      <button
        type="button"
        className="size-8 rounded-full border border-white/10 text-lg text-white transition hover:bg-white/10"
        onClick={() => onChange(Math.max(1, value - 1))}
        aria-label="Decrease quantity"
      >
        -
      </button>
      <span className="min-w-6 text-center text-sm text-white">{value}</span>
      <button
        type="button"
        className="size-8 rounded-full border border-white/10 text-lg text-white transition hover:bg-white/10"
        onClick={() => onChange(Math.min(9, value + 1))}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  )
}

export function PageHero({
  eyebrow,
  title,
  body,
  image,
  actions,
}: {
  eyebrow: string
  title: string
  body: string
  image: string
  actions?: React.ReactNode
}) {
  return (
    <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
      <div className="space-y-6">
        <p className="text-[0.7rem] uppercase tracking-[0.42em] text-ink-300">{eyebrow}</p>
        <h1 className="font-display text-5xl tracking-[-0.04em] text-white md:text-7xl">
          {title}
        </h1>
        <p className="max-w-2xl text-lg leading-8 text-ink-200">{body}</p>
        {actions}
      </div>
      <div className="overflow-hidden rounded-[32px] border border-white/10">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
    </section>
  )
}

export function LoadingState({ label }: { label: string }) {
  return (
    <div className="rounded-[28px] border border-white/10 bg-white/5 p-10 text-center text-white">
      <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-white/15 border-t-white" />
      <p className="mt-4 text-sm uppercase tracking-[0.28em] text-ink-300">{label}</p>
    </div>
  )
}
