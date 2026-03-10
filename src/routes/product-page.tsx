import {
  EmptyCollection,
  InventoryBadge,
  LoadingState,
  QuantityStepper,
} from "@/components/site/primitives"
import { Button } from "@/components/ui/button"
import { useCart, useProduct } from "@/hooks/use-storefront-data"
import { formatCurrency } from "@/lib/format"
import { ArrowRight, Check } from "lucide-react"
import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { toast } from "sonner"

export function ProductPage() {
  const { slug = "" } = useParams()
  const { data: product, isLoading } = useProduct(slug)
  const { addLine, isMutating } = useCart()
  const [activeImage, setActiveImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [selectedVariantId, setSelectedVariantId] = useState("")

  useEffect(() => {
    if (product) {
      setSelectedVariantId(product.variants[0]?.id ?? "")
      setActiveImage(0)
      setQuantity(1)
    }
  }, [product])

  if (isLoading) {
    return <LoadingState label="Loading product" />
  }

  if (!product) {
    return (
      <EmptyCollection
        title="Product not found."
        body="The requested product slug is not available in the mock catalog."
        actionLabel="Back to shop"
        actionTo="/shop"
      />
    )
  }

  const selectedVariant = product.variants.find((variant) => variant.id === selectedVariantId) ?? product.variants[0]
  const currentPrice = selectedVariant?.price ?? product.price

  const handleAddToCart = async () => {
    try {
      await addLine({
        productId: product.id,
        variantId: selectedVariant.id,
        quantity,
      })
      toast.success(`${product.title} added to cart.`)
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not add to cart.")
    }
  }

  return (
    <section className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="space-y-4">
        <div className="overflow-hidden rounded-[32px] border border-white/10">
          <img
            src={product.gallery[activeImage] ?? product.heroImage}
            alt={product.title}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="grid grid-cols-3 gap-3">
          {product.gallery.map((image, index) => (
            <button
              key={image}
              type="button"
              className={`overflow-hidden rounded-[22px] border ${activeImage === index ? "border-white" : "border-white/10"} transition`}
              onClick={() => setActiveImage(index)}
            >
              <img src={image} alt={`${product.title} gallery ${index + 1}`} className="aspect-square h-full w-full object-cover" />
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-8">
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-[0.7rem] uppercase tracking-[0.4em] text-ink-300">{product.collection}</p>
            <InventoryBadge state={product.inventoryState} />
          </div>
          <h1 className="font-display text-5xl tracking-[-0.04em] text-white md:text-6xl">{product.title}</h1>
          <p className="max-w-2xl text-lg leading-8 text-ink-200">{product.detail}</p>
          <div className="flex items-end gap-3">
            <p className="text-4xl text-white">{formatCurrency(currentPrice)}</p>
            {product.compareAtPrice ? <p className="pb-1 text-sm text-ink-300 line-through">{formatCurrency(product.compareAtPrice)}</p> : null}
          </div>
        </div>

        <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
          <p className="text-xs uppercase tracking-[0.32em] text-ink-300">Choose format</p>
          <div className="mt-4 grid gap-3">
            {product.variants.map((variant) => (
              <button
                key={variant.id}
                type="button"
                className={`flex items-center justify-between rounded-[22px] border px-4 py-4 text-left transition ${selectedVariantId === variant.id ? "border-white bg-white/10" : "border-white/10 hover:bg-white/5"}`}
                onClick={() => setSelectedVariantId(variant.id)}
              >
                <div>
                  <p className="text-white">{variant.name}</p>
                  <p className="text-sm text-ink-300">
                    {variant.format} / {variant.stock > 0 ? `${variant.stock} left` : "Waitlist only"}
                  </p>
                </div>
                <div className="flex items-center gap-2 text-white">
                  {formatCurrency(variant.price)}
                  {selectedVariantId === variant.id ? <Check className="size-4" /> : null}
                </div>
              </button>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <QuantityStepper value={quantity} onChange={setQuantity} />
            <Button
              type="button"
              className="h-12 flex-1 bg-white text-night hover:bg-white/90"
              onClick={() => void handleAddToCart()}
              disabled={isMutating || !selectedVariant}
            >
              Add to cart
            </Button>
          </div>

          <p className="mt-4 text-sm leading-7 text-ink-200">{product.shippingNote}</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <p className="text-xs uppercase tracking-[0.32em] text-ink-300">Materials</p>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-ink-200">
              {product.materials.map((material) => (
                <li key={material}>• {material}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <p className="text-xs uppercase tracking-[0.32em] text-ink-300">Related release</p>
            <p className="mt-4 text-sm leading-7 text-ink-200">
              This product is linked to the music route so an era can sell objects without breaking the story.
            </p>
            {product.relatedReleaseSlug ? (
              <Button asChild variant="outline" className="mt-6 border-white/15 bg-transparent text-white hover:bg-white/10">
                <Link to={`/music/${product.relatedReleaseSlug}`}>
                  Open release page
                  <ArrowRight />
                </Link>
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}
