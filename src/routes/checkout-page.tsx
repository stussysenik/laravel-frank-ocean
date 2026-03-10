import {
  EmptyCollection,
  LoadingState,
} from "@/components/site/primitives"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useCart, useCheckout, useLastOrder } from "@/hooks/use-storefront-data"
import { formatCurrency, formatDate } from "@/lib/format"
import type { CheckoutDraft } from "@/types/domain"
import { useEffect, useId, useState } from "react"
import { Link } from "react-router-dom"
import { toast } from "sonner"

const requiredFields: Array<keyof CheckoutDraft> = [
  "email",
  "firstName",
  "lastName",
  "address1",
  "city",
  "postalCode",
]

export function CheckoutPage() {
  const { data: cart, isLoading: cartLoading } = useCart()
  const { draftQuery, shippingQuery, summaryQuery, updateDraft, submitPayment, isSaving } = useCheckout()
  const { data: lastOrder } = useLastOrder()
  const [form, setForm] = useState<CheckoutDraft | null>(null)
  const promoId = useId()
  const notesId = useId()

  useEffect(() => {
    if (draftQuery.data) {
      setForm(draftQuery.data)
    }
  }, [draftQuery.data])

  if (cartLoading || draftQuery.isLoading || shippingQuery.isLoading || summaryQuery.isLoading || !form || !cart) {
    return <LoadingState label="Loading checkout" />
  }

  if (!cart.lines.length && form.paymentState !== "confirmed") {
    return (
      <EmptyCollection
        title="Checkout is waiting for a cart."
        body="The form, shipping logic, and summary are all implemented, but checkout should start from at least one line item."
        actionLabel="Open the shop"
        actionTo="/shop"
      />
    )
  }

  if (form.paymentState === "confirmed" && lastOrder) {
    return (
      <section className="mx-auto grid max-w-3xl gap-8 text-center">
        <div className="rounded-[32px] border border-white/10 bg-white/5 p-10">
          <p className="text-[0.7rem] uppercase tracking-[0.42em] text-ink-300">Order confirmed</p>
          <h1 className="mt-4 font-display text-5xl text-white">Thanks. The mock checkout completed.</h1>
          <p className="mt-4 text-sm leading-7 text-ink-200">
            Order {lastOrder.id} for {lastOrder.customerName} was recorded on {formatDate(lastOrder.createdAt)}.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <div className="rounded-[24px] border border-white/10 bg-black/20 p-4">
              <p className="text-xs uppercase tracking-[0.28em] text-ink-300">Items</p>
              <p className="mt-3 text-2xl text-white">{lastOrder.items}</p>
            </div>
            <div className="rounded-[24px] border border-white/10 bg-black/20 p-4">
              <p className="text-xs uppercase tracking-[0.28em] text-ink-300">Total</p>
              <p className="mt-3 text-2xl text-white">{formatCurrency(lastOrder.total)}</p>
            </div>
            <div className="rounded-[24px] border border-white/10 bg-black/20 p-4">
              <p className="text-xs uppercase tracking-[0.28em] text-ink-300">Status</p>
              <p className="mt-3 text-2xl text-white">{lastOrder.status}</p>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild className="bg-white text-night hover:bg-white/90">
              <Link to="/shop">Return to shop</Link>
            </Button>
            <Button asChild variant="outline" className="border-white/15 bg-transparent text-white hover:bg-white/10">
              <Link to="/internal">Open order viewer</Link>
            </Button>
          </div>
        </div>
      </section>
    )
  }

  const shippingOptions = shippingQuery.data ?? []
  const summary = summaryQuery.data

  const persist = async (patch: Partial<CheckoutDraft>) => {
    const nextForm = { ...form, ...patch }
    setForm(nextForm)
    await updateDraft(patch)
  }

  const handleSubmit = async () => {
    const missing = requiredFields.find((field) => !form[field].trim())

    if (missing) {
      toast.error("Complete the required checkout fields first.")
      return
    }

    try {
      await updateDraft(form)
      const order = await submitPayment()
      toast.success(`Order ${order.id} confirmed.`)
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Checkout failed.")
    }
  }

  return (
    <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-6">
        <div>
          <p className="text-[0.7rem] uppercase tracking-[0.42em] text-ink-300">Checkout</p>
          <h1 className="mt-4 font-display text-5xl text-white">Shippable UX, mock processor.</h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-ink-200">
            The package stops short of live payments, but the data shape is ready for real provider integration later.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <InputField
            label="Email"
            value={form.email}
            onChange={(value) => setForm({ ...form, email: value })}
            onBlur={() => void persist({ email: form.email })}
            type="email"
          />
          <InputField
            label="Country"
            value={form.country}
            onChange={(value) => setForm({ ...form, country: value })}
            onBlur={() => void persist({ country: form.country })}
          />
          <InputField
            label="First name"
            value={form.firstName}
            onChange={(value) => setForm({ ...form, firstName: value })}
            onBlur={() => void persist({ firstName: form.firstName })}
          />
          <InputField
            label="Last name"
            value={form.lastName}
            onChange={(value) => setForm({ ...form, lastName: value })}
            onBlur={() => void persist({ lastName: form.lastName })}
          />
          <InputField
            label="Address"
            value={form.address1}
            onChange={(value) => setForm({ ...form, address1: value })}
            onBlur={() => void persist({ address1: form.address1 })}
            className="md:col-span-2"
          />
          <InputField
            label="City"
            value={form.city}
            onChange={(value) => setForm({ ...form, city: value })}
            onBlur={() => void persist({ city: form.city })}
          />
          <InputField
            label="Postal code"
            value={form.postalCode}
            onChange={(value) => setForm({ ...form, postalCode: value })}
            onBlur={() => void persist({ postalCode: form.postalCode })}
          />
        </div>

        <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
          <p className="text-xs uppercase tracking-[0.32em] text-ink-300">Shipping</p>
          <div className="mt-4 grid gap-3">
            {shippingOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                className={`rounded-[22px] border px-4 py-4 text-left transition ${form.shippingOptionId === option.id ? "border-white bg-white/10" : "border-white/10 hover:bg-white/5"}`}
                onClick={() => void persist({ shippingOptionId: option.id })}
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-white">{option.label}</p>
                    <p className="text-sm text-ink-300">{option.estimate}</p>
                  </div>
                  <p className="text-white">{formatCurrency(option.price)}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-[1fr_auto]">
          <div className="space-y-2">
            <label htmlFor={promoId} className="text-xs uppercase tracking-[0.32em] text-ink-300">
              Promo code
            </label>
            <Input
              id={promoId}
              value={form.promoCode}
              onChange={(event) => setForm({ ...form, promoCode: event.target.value })}
              onBlur={() => void persist({ promoCode: form.promoCode })}
              placeholder="Use AFTERGLOW10"
              className="h-12 border-white/10 bg-white/5 text-white placeholder:text-ink-300"
            />
          </div>
          <Button
            type="button"
            variant="outline"
            className="mt-auto h-12 border-white/15 bg-transparent text-white hover:bg-white/10"
            onClick={() => void persist({ promoCode: form.promoCode })}
          >
            Apply
          </Button>
        </div>

        <div className="space-y-2">
          <label htmlFor={notesId} className="text-xs uppercase tracking-[0.32em] text-ink-300">
            Notes
          </label>
          <Textarea
            id={notesId}
            value={form.notes}
            onChange={(event) => setForm({ ...form, notes: event.target.value })}
            onBlur={() => void persist({ notes: form.notes })}
            placeholder="Gift note, delivery detail, or zero note at all."
            className="min-h-28 border-white/10 bg-white/5 text-white placeholder:text-ink-300"
          />
        </div>
      </div>

      <aside className="space-y-5 rounded-[28px] border border-white/10 bg-white/5 p-6">
        <div>
          <p className="text-[0.7rem] uppercase tracking-[0.42em] text-ink-300">Order summary</p>
          <h2 className="mt-4 font-display text-4xl text-white">Payment step</h2>
        </div>

        <div className="space-y-4 border-y border-white/10 py-5">
          {cart.lines.map((line) => (
            <div key={line.id} className="flex items-center justify-between gap-4 text-sm text-ink-200">
              <span>
                {line.title} x {line.quantity}
              </span>
              <span>{formatCurrency(line.unitPrice * line.quantity)}</span>
            </div>
          ))}
        </div>

        <div className="space-y-3 text-sm text-ink-200">
          <div className="flex items-center justify-between">
            <span>Subtotal</span>
            <span>{formatCurrency(summary?.subtotal ?? 0)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Shipping</span>
            <span>{formatCurrency(summary?.shipping ?? 0)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Tax</span>
            <span>{formatCurrency(summary?.tax ?? 0)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Discount</span>
            <span>-{formatCurrency(summary?.discount ?? 0)}</span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-5 text-lg text-white">
          <span>Total</span>
          <span>{formatCurrency(summary?.total ?? 0)}</span>
        </div>

        <Button
          type="button"
          className="h-12 w-full bg-white text-night hover:bg-white/90"
          onClick={() => void handleSubmit()}
          disabled={isSaving}
        >
          {isSaving ? "Processing..." : "Pay with mock processor"}
        </Button>
        <p className="text-xs leading-6 text-ink-300">
          This mock payment step records an order, clears the cart, and surfaces the order in the internal console.
        </p>
      </aside>
    </section>
  )
}

function InputField({
  label,
  value,
  onChange,
  onBlur,
  type = "text",
  className,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  onBlur: () => void
  type?: string
  className?: string
}) {
  const inputId = useId()

  return (
    <div className={className}>
      <label htmlFor={inputId} className="text-xs uppercase tracking-[0.32em] text-ink-300">
        {label}
      </label>
      <Input
        id={inputId}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
        className="mt-2 h-12 border-white/10 bg-white/5 text-white placeholder:text-ink-300"
      />
    </div>
  )
}
