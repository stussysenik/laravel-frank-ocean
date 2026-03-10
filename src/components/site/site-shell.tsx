import { SiteFooter } from "@/components/site/site-footer"
import { SiteHeader } from "@/components/site/site-header"
import { MiniCartSheet } from "@/components/site/mini-cart-sheet"
import { SearchDialog } from "@/components/site/search-dialog"
import { useCart } from "@/hooks/use-storefront-data"
import { useEffect, useState } from "react"
import { Outlet, useLocation } from "react-router-dom"

export function SiteShell() {
  const [searchOpen, setSearchOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const location = useLocation()
  const { data: cart } = useCart()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [location.pathname])

  useEffect(() => {
    const titleMap: Record<string, string> = {
      "/": "Aster Vale Archive",
      "/music": "Music | Aster Vale",
      "/shop": "Shop | Aster Vale",
      "/journal": "Journal | Aster Vale",
      "/cart": "Cart | Aster Vale",
      "/checkout": "Checkout | Aster Vale",
      "/account": "Account | Aster Vale",
      "/internal": "Internal | Aster Vale",
    }

    const matchedPrefix = Object.keys(titleMap).find(
      (key) => key !== "/" && location.pathname.startsWith(key)
    )

    document.title = matchedPrefix ? titleMap[matchedPrefix] : titleMap[location.pathname] ?? "Aster Vale Archive"
  }, [location.pathname])

  return (
    <div className="relative min-h-screen overflow-hidden bg-night text-white">
      <div className="site-aura pointer-events-none" aria-hidden="true" />
      <SiteHeader
        cartCount={cart?.itemCount ?? 0}
        onSearchOpen={() => setSearchOpen(true)}
        onCartOpen={() => setCartOpen(true)}
      />
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
      <MiniCartSheet open={cartOpen} onOpenChange={setCartOpen} />
      <main className="relative mx-auto flex min-h-[calc(100vh-88px)] w-full max-w-7xl flex-col gap-20 px-4 py-10 md:px-8 md:py-14">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}
