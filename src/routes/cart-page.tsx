import {
  EmptyCollection,
  LoadingState,
  QuantityStepper,
} from "@/components/site/primitives"
import { Button } from "@/components/ui/button"
import { useCart } from "@/hooks/use-storefront-data"
import { formatCurrency } from "@/lib/format"
import { Link } from "react-router-dom"

export function CartPage() {
  const { data: cart, isLoading, removeLine, updateLine, clearAll, isMutating } = useCart()

  if (isLoading || !cart) {
    return <LoadingState label="Loading cart" />
  }

  if (!cart.lines.length) {
    return (
      <EmptyCollection
        title="Your cart is empty."
        body="The cart route is live. Add a product from the shop to test quantity changes, mini-cart sync, and checkout handoff."
        actionLabel="Browse the shop"
        actionTo="/shop"
      />
    )
  }

  return (
    <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-4">
        <div>
          <p className="text-[0.7rem] uppercase tracking-[0.42em] text-ink-300">Cart</p>
          <h1 className="mt-4 font-display text-5xl text-white">A basket built for artist drops.</h1>
        </div>

        {cart.lines.map((line) => (
          <div
            key={line.id}
            className="grid gap-4 rounded-[28px] border border-white/10 bg-white/5 p-5 md:grid-cols-[110px_1fr_auto]"
          >
            <img src={line.image} alt={line.title} className="h-28 w-full rounded-[24px] object-cover" />
            <div className="space-y-3">
              <div>
                <p className="font-display text-2xl text-white">{line.title}</p>
                <p className="text-sm text-ink-300">{line.variantName}</p>
              </div>
              <QuantityStepper
                value={line.quantity}
                onChange={(nextValue) => void updateLine({ lineId: line.id, quantity: nextValue })}
              />
              <button
                type="button"
                className="text-xs uppercase tracking-[0.28em] text-ink-300 transition hover:text-white"
                onClick={() => void removeLine(line.id)}
                disabled={isMutating}
              >
                Remove
              </button>
            </div>
            <p className="text-xl text-white">{formatCurrency(line.unitPrice * line.quantity)}</p>
          </div>
        ))}
      </div>

      <aside className="space-y-5 rounded-[28px] border border-white/10 bg-white/5 p-6">
        <div>
          <p className="text-[0.7rem] uppercase tracking-[0.42em] text-ink-300">Summary</p>
          <h2 className="mt-4 font-display text-4xl text-white">Ready for checkout.</h2>
        </div>
        <div className="space-y-4 border-y border-white/10 py-5 text-sm text-ink-200">
          <div className="flex items-center justify-between">
            <span>Items</span>
            <span>{cart.itemCount}</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Subtotal</span>
            <span>{formatCurrency(cart.subtotal)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Shipping and tax</span>
            <span>Calculated at checkout</span>
          </div>
        </div>
        <div className="grid gap-3">
          <Button asChild className="h-12 bg-white text-night hover:bg-white/90">
            <Link to="/checkout">Continue to checkout</Link>
          </Button>
          <Button
            type="button"
            variant="outline"
            className="h-12 border-white/15 bg-transparent text-white hover:bg-white/10"
            onClick={() => void clearAll()}
            disabled={isMutating}
          >
            Clear cart
          </Button>
        </div>
      </aside>
    </section>
  )
}
