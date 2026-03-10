import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Menu, Search, ShoppingBag } from "lucide-react"
import { NavLink, Link } from "react-router-dom"

const links = [
  { label: "Home", to: "/" },
  { label: "Music", to: "/music" },
  { label: "Shop", to: "/shop" },
  { label: "Journal", to: "/journal" },
  { label: "Checkout", to: "/checkout" },
  { label: "Internal", to: "/internal" },
]

export function SiteHeader({
  cartCount,
  onSearchOpen,
  onCartOpen,
}: {
  cartCount: number
  onSearchOpen: () => void
  onCartOpen: () => void
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-night/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 md:px-8">
        <div className="flex items-center gap-8">
          <Link to="/" className="font-display text-2xl tracking-[0.16em] text-white">
            ASTER VALE
          </Link>
          <nav className="hidden items-center gap-5 lg:flex">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  cn(
                    "text-sm uppercase tracking-[0.28em] text-ink-300 transition hover:text-white",
                    isActive && "text-white"
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="text-white hover:bg-white/10 hover:text-white"
            onClick={onSearchOpen}
          >
            <Search />
            Search
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="text-white hover:bg-white/10 hover:text-white"
            onClick={onCartOpen}
          >
            <ShoppingBag />
            Cart
            <span className="rounded-full bg-white px-2 py-0.5 text-[0.68rem] text-night">
              {cartCount}
            </span>
          </Button>
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="lg:hidden text-white hover:bg-white/10 hover:text-white"
          >
            <Link to="/shop">
              <Menu />
              Browse
            </Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
