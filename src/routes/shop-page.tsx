import {
  EmptyCollection,
  LoadingState,
  PageHero,
  ProductTile,
} from "@/components/site/primitives"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useProducts } from "@/hooks/use-storefront-data"
import { useDeferredValue, useState } from "react"

const categories = ["All", "Vinyl", "Apparel", "Print", "Accessory"] as const
const availability = ["All", "in-stock", "limited", "preorder", "sold-out"] as const

export function ShopPage() {
  const { data: products = [], isLoading } = useProducts()
  const [category, setCategory] = useState<(typeof categories)[number]>("All")
  const [inventory, setInventory] = useState<(typeof availability)[number]>("All")
  const [query, setQuery] = useState("")
  const deferredQuery = useDeferredValue(query)

  if (isLoading) {
    return <LoadingState label="Loading catalog" />
  }

  const filtered = products.filter((product) => {
    const matchesCategory = category === "All" || product.category === category
    const matchesInventory = inventory === "All" || product.inventoryState === inventory
    const matchesQuery =
      !deferredQuery ||
      `${product.title} ${product.description} ${product.collection}`
        .toLowerCase()
        .includes(deferredQuery.toLowerCase())

    return matchesCategory && matchesInventory && matchesQuery
  })

  return (
    <>
      <PageHero
        eyebrow="Shop"
        title="Objects built around the music."
        body="Catalog, product detail, mini-cart, full cart, and checkout all live in one package. Filters stay tactile instead of cluttered."
        image={products[0]?.heroImage ?? "/images/blonded-vote-poster.jpg"}
        actions={
          <div className="grid w-full max-w-2xl gap-3">
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by title, collection, or mood"
              className="h-12 border-white/10 bg-white/5 text-white placeholder:text-ink-300"
            />
            <div className="flex flex-wrap gap-2">
              {categories.map((item) => (
                <Button
                  key={item}
                  type="button"
                  variant="outline"
                  className={category === item ? "border-white bg-white text-night" : "border-white/15 bg-white/5 text-white"}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </Button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {availability.map((item) => (
                <Button
                  key={item}
                  type="button"
                  variant="ghost"
                  className={inventory === item ? "bg-white/15 text-white" : "text-ink-300 hover:bg-white/10 hover:text-white"}
                  onClick={() => setInventory(item)}
                >
                  {item === "All" ? item : item.replace("-", " ")}
                </Button>
              ))}
            </div>
          </div>
        }
      />

      {filtered.length ? (
        <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((product) => (
            <ProductTile key={product.id} product={product} />
          ))}
        </section>
      ) : (
        <EmptyCollection
          title="No products match this filter."
          body="Reset the filters or update a product's category and inventory state in the internal console."
          actionLabel="Open internals"
          actionTo="/internal"
        />
      )}
    </>
  )
}
