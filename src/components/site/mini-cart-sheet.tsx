import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { useCart } from "@/hooks/use-storefront-data"
import { formatCurrency } from "@/lib/format"
import { ShoppingBag } from "lucide-react"
import { Link } from "react-router-dom"

export function MiniCartSheet({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const { data: cart, removeLine, updateLine, isMutating } = useCart()

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="border-white/10 bg-night text-white sm:max-w-md">
        <SheetHeader className="border-b border-white/10">
          <SheetTitle className="font-display text-3xl text-white">Cart</SheetTitle>
          <SheetDescription className="text-ink-200">
            Keep the cart persistent, visible, and light-touch across the whole storefront.
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 space-y-4 overflow-y-auto px-4 py-6">
          {cart?.lines.length ? (
            cart.lines.map((line) => (
              <div
                key={line.id}
                className="rounded-[24px] border border-white/10 bg-white/5 p-4"
              >
                <div className="flex gap-4">
                  <img
                    src={line.image}
                    alt={line.title}
                    className="h-20 w-16 rounded-2xl object-cover"
                  />
                  <div className="flex-1 space-y-2">
                    <div>
                      <p className="font-medium text-white">{line.title}</p>
                      <p className="text-sm text-ink-300">{line.variantName}</p>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="inline-flex items-center gap-2 text-sm text-ink-200">
                        <button
                          type="button"
                          className="size-7 rounded-full border border-white/10 transition hover:bg-white/10"
                          onClick={() => void updateLine({ lineId: line.id, quantity: line.quantity - 1 })}
                          disabled={isMutating}
                        >
                          -
                        </button>
                        <span>{line.quantity}</span>
                        <button
                          type="button"
                          className="size-7 rounded-full border border-white/10 transition hover:bg-white/10"
                          onClick={() => void updateLine({ lineId: line.id, quantity: line.quantity + 1 })}
                          disabled={isMutating}
                        >
                          +
                        </button>
                      </div>
                      <p>{formatCurrency(line.unitPrice * line.quantity)}</p>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  className="mt-4 text-sm uppercase tracking-[0.24em] text-ink-300 transition hover:text-white"
                  onClick={() => void removeLine(line.id)}
                  disabled={isMutating}
                >
                  Remove
                </button>
              </div>
            ))
          ) : (
            <div className="rounded-[24px] border border-dashed border-white/15 bg-white/5 p-8 text-center">
              <div className="mx-auto flex size-12 items-center justify-center rounded-full border border-white/10">
                <ShoppingBag className="size-5 text-ink-200" />
              </div>
              <p className="mt-4 text-sm leading-7 text-ink-200">
                Your mini-cart is empty. Add a release object, a print, or an apparel piece to see the full flow.
              </p>
            </div>
          )}
        </div>

        <SheetFooter className="border-t border-white/10">
          <div className="w-full space-y-4">
            <div className="flex items-center justify-between text-sm text-ink-200">
              <span>Subtotal</span>
              <span>{formatCurrency(cart?.subtotal ?? 0)}</span>
            </div>
            <div className="grid gap-2">
              <Button
                asChild
                className="w-full bg-white text-night hover:bg-white/90"
                onClick={() => onOpenChange(false)}
              >
                <Link to="/checkout">Checkout</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="w-full border-white/15 bg-transparent text-white hover:bg-white/10"
                onClick={() => onOpenChange(false)}
              >
                <Link to="/cart">View cart</Link>
              </Button>
            </div>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
