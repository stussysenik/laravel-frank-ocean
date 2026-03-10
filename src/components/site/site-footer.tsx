import { artistProfile } from "@/data/mock-data"
import { ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-white/10 bg-black/30">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-12 md:grid-cols-[1.4fr_0.8fr_0.8fr] md:px-8">
        <div className="space-y-5">
          <p className="text-[0.68rem] uppercase tracking-[0.38em] text-ink-300">
            Artist Storefront Package
          </p>
          <h2 className="font-display text-3xl text-white md:text-4xl">
            Music, objects, notes, and the space between them.
          </h2>
          <p className="max-w-xl text-sm leading-7 text-ink-200">
            {artistProfile.statement}
          </p>
        </div>

        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.32em] text-ink-300">Routes</p>
          <Link className="footer-link" to="/music">
            Music
          </Link>
          <Link className="footer-link" to="/shop">
            Shop
          </Link>
          <Link className="footer-link" to="/journal">
            Journal
          </Link>
          <Link className="footer-link" to="/internal">
            Internal
          </Link>
        </div>

        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.32em] text-ink-300">Streaming</p>
          {artistProfile.streamingLinks.map((link) => (
            <a
              key={link.label}
              className="footer-link flex items-center gap-2"
              href={link.url}
              target="_blank"
              rel="noreferrer"
            >
              {link.label}
              <ArrowUpRight className="size-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
