import { EmptyCollection, LoadingState } from "@/components/site/primitives"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { useInternalData } from "@/hooks/use-storefront-data"
import { formatCurrency, formatDate } from "@/lib/format"
import type { FeaturedSlot, Product, Release } from "@/types/domain"
import { useEffect, useState } from "react"
import { toast } from "sonner"

export function InternalPage() {
  const {
    dashboardQuery,
    productsQuery,
    releasesQuery,
    slotsQuery,
    ordersQuery,
    customersQuery,
    saveProduct,
    saveRelease,
    saveSlots,
    resetState,
    isSaving,
  } = useInternalData()

  const [selectedProductId, setSelectedProductId] = useState("")
  const [selectedReleaseId, setSelectedReleaseId] = useState("")
  const [productDraft, setProductDraft] = useState<Product | null>(null)
  const [releaseDraft, setReleaseDraft] = useState<Release | null>(null)
  const [slotDrafts, setSlotDrafts] = useState<FeaturedSlot[]>([])

  useEffect(() => {
    const firstProduct = productsQuery.data?.[0]
    if (firstProduct && !selectedProductId) {
      setSelectedProductId(firstProduct.id)
      setProductDraft(firstProduct)
    }
  }, [productsQuery.data, selectedProductId])

  useEffect(() => {
    const current = productsQuery.data?.find((product) => product.id === selectedProductId)
    if (current) {
      setProductDraft(current)
    }
  }, [productsQuery.data, selectedProductId])

  useEffect(() => {
    const firstRelease = releasesQuery.data?.[0]
    if (firstRelease && !selectedReleaseId) {
      setSelectedReleaseId(firstRelease.id)
      setReleaseDraft(firstRelease)
    }
  }, [releasesQuery.data, selectedReleaseId])

  useEffect(() => {
    const current = releasesQuery.data?.find((release) => release.id === selectedReleaseId)
    if (current) {
      setReleaseDraft(current)
    }
  }, [releasesQuery.data, selectedReleaseId])

  useEffect(() => {
    if (slotsQuery.data) {
      setSlotDrafts(slotsQuery.data)
    }
  }, [slotsQuery.data])

  if (
    dashboardQuery.isLoading ||
    productsQuery.isLoading ||
    releasesQuery.isLoading ||
    slotsQuery.isLoading ||
    ordersQuery.isLoading ||
    customersQuery.isLoading
  ) {
    return <LoadingState label="Loading internal workspace" />
  }

  const dashboard = dashboardQuery.data
  const products = productsQuery.data ?? []
  const releases = releasesQuery.data ?? []
  const orders = ordersQuery.data ?? []
  const customers = customersQuery.data ?? []

  if (!dashboard) {
    return (
      <EmptyCollection
        title="Internal data unavailable."
        body="The CMS-lite shell could not load its seeded data."
      />
    )
  }

  return (
    <section className="space-y-8">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-4">
          <p className="text-[0.7rem] uppercase tracking-[0.42em] text-ink-300">Internal</p>
          <h1 className="font-display text-5xl text-white">Artist CMS lite, no analytics dashboard.</h1>
          <p className="max-w-3xl text-sm leading-7 text-ink-200">
            Edit releases, products, and feature slots. Orders and customers are visible, but there is no marketing telemetry or analytics surface.
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          className="border-white/15 bg-transparent text-white hover:bg-white/10"
          onClick={() => {
            void resetState().then(() => toast.success("Mock state reset to defaults."))
          }}
          disabled={isSaving}
        >
          Reset mock state
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-5">
        <DashboardCard label="Live products" value={String(dashboard.liveProducts)} />
        <DashboardCard label="Live releases" value={String(dashboard.liveReleases)} />
        <DashboardCard label="Featured slots" value={String(dashboard.featuredDrops)} />
        <DashboardCard label="Queued orders" value={String(dashboard.queuedOrders)} />
        <DashboardCard label="Repeat customers" value={String(dashboard.repeatCustomers)} />
      </div>

      <Tabs defaultValue="products" className="space-y-6">
        <TabsList className="h-auto flex-wrap bg-white/5 p-1">
          <TabsTrigger value="products">Products</TabsTrigger>
          <TabsTrigger value="releases">Releases</TabsTrigger>
          <TabsTrigger value="features">Feature slots</TabsTrigger>
          <TabsTrigger value="orders">Orders</TabsTrigger>
          <TabsTrigger value="customers">Customers</TabsTrigger>
        </TabsList>

        <TabsContent value="products">
          <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
            <TableWrap title="Catalog">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {products.map((product) => (
                    <TableRow
                      key={product.id}
                      className={selectedProductId === product.id ? "bg-white/10" : ""}
                      onClick={() => setSelectedProductId(product.id)}
                    >
                      <TableCell>{product.title}</TableCell>
                      <TableCell>{product.category}</TableCell>
                      <TableCell>{product.inventoryState}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableWrap>

            {productDraft ? (
              <FormCard title="Edit product">
                <InternalInput label="Title" value={productDraft.title} onChange={(value) => setProductDraft({ ...productDraft, title: value })} />
                <InternalInput label="Collection" value={productDraft.collection} onChange={(value) => setProductDraft({ ...productDraft, collection: value })} />
                <InternalInput label="Badge" value={productDraft.badge ?? ""} onChange={(value) => setProductDraft({ ...productDraft, badge: value })} />
                <InternalInput label="Inventory state" value={productDraft.inventoryState} onChange={(value) => setProductDraft({ ...productDraft, inventoryState: value as Product["inventoryState"] })} />
                <InternalInput label="Price" value={String(productDraft.price)} onChange={(value) => setProductDraft({ ...productDraft, price: Number(value) || 0 })} type="number" />
                <InternalTextarea label="Description" value={productDraft.description} onChange={(value) => setProductDraft({ ...productDraft, description: value })} />
                <InternalTextarea label="Detail" value={productDraft.detail} onChange={(value) => setProductDraft({ ...productDraft, detail: value })} />
                <Button
                  type="button"
                  className="bg-white text-night hover:bg-white/90"
                  onClick={() => {
                    void saveProduct(productDraft).then(() => toast.success("Product saved."))
                  }}
                  disabled={isSaving}
                >
                  Save product
                </Button>
              </FormCard>
            ) : null}
          </div>
        </TabsContent>

        <TabsContent value="releases">
          <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
            <TableWrap title="Release archive">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {releases.map((release) => (
                    <TableRow
                      key={release.id}
                      className={selectedReleaseId === release.id ? "bg-white/10" : ""}
                      onClick={() => setSelectedReleaseId(release.id)}
                    >
                      <TableCell>{release.title}</TableCell>
                      <TableCell>{release.type}</TableCell>
                      <TableCell>{release.status}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableWrap>

            {releaseDraft ? (
              <FormCard title="Edit release">
                <InternalInput label="Title" value={releaseDraft.title} onChange={(value) => setReleaseDraft({ ...releaseDraft, title: value })} />
                <InternalInput label="Era" value={releaseDraft.era} onChange={(value) => setReleaseDraft({ ...releaseDraft, era: value })} />
                <InternalInput label="Status" value={releaseDraft.status} onChange={(value) => setReleaseDraft({ ...releaseDraft, status: value as Release["status"] })} />
                <InternalTextarea label="Description" value={releaseDraft.description} onChange={(value) => setReleaseDraft({ ...releaseDraft, description: value })} />
                <InternalTextarea label="Highlight" value={releaseDraft.highlight} onChange={(value) => setReleaseDraft({ ...releaseDraft, highlight: value })} />
                <Button
                  type="button"
                  className="bg-white text-night hover:bg-white/90"
                  onClick={() => {
                    void saveRelease(releaseDraft).then(() => toast.success("Release saved."))
                  }}
                  disabled={isSaving}
                >
                  Save release
                </Button>
              </FormCard>
            ) : null}
          </div>
        </TabsContent>

        <TabsContent value="features">
          <FormCard title="Feature slot manager">
            <div className="grid gap-4">
              {slotDrafts.map((slot, index) => (
                <div key={slot.id} className="rounded-[24px] border border-white/10 bg-black/20 p-5">
                  <p className="text-xs uppercase tracking-[0.32em] text-ink-300">Slot {index + 1}</p>
                  <div className="mt-4 grid gap-4 md:grid-cols-2">
                    <InternalInput
                      label="Eyebrow"
                      value={slot.eyebrow}
                      onChange={(value) => updateSlot(slot.id, { eyebrow: value }, setSlotDrafts)}
                    />
                    <InternalInput
                      label="Headline"
                      value={slot.headline}
                      onChange={(value) => updateSlot(slot.id, { headline: value }, setSlotDrafts)}
                    />
                    <InternalTextarea
                      label="Body"
                      value={slot.body}
                      onChange={(value) => updateSlot(slot.id, { body: value }, setSlotDrafts)}
                      className="md:col-span-2"
                    />
                    <InternalInput
                      label="CTA label"
                      value={slot.ctaLabel}
                      onChange={(value) => updateSlot(slot.id, { ctaLabel: value }, setSlotDrafts)}
                    />
                    <InternalInput
                      label="CTA href"
                      value={slot.ctaHref}
                      onChange={(value) => updateSlot(slot.id, { ctaHref: value }, setSlotDrafts)}
                    />
                    <InternalInput
                      label="Entity type"
                      value={slot.entityType}
                      onChange={(value) => updateSlot(slot.id, { entityType: value as FeaturedSlot["entityType"] }, setSlotDrafts)}
                    />
                    <InternalInput
                      label="Entity slug"
                      value={slot.entitySlug}
                      onChange={(value) => updateSlot(slot.id, { entitySlug: value }, setSlotDrafts)}
                    />
                  </div>
                </div>
              ))}
            </div>
            <Button
              type="button"
              className="bg-white text-night hover:bg-white/90"
              onClick={() => {
                void saveSlots(slotDrafts).then(() => toast.success("Feature slots saved."))
              }}
              disabled={isSaving}
            >
              Save feature slots
            </Button>
          </FormCard>
        </TabsContent>

        <TabsContent value="orders">
          <TableWrap title="Orders">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell>{order.id}</TableCell>
                    <TableCell>{order.customerName}</TableCell>
                    <TableCell>{formatDate(order.createdAt)}</TableCell>
                    <TableCell>{formatCurrency(order.total)}</TableCell>
                    <TableCell>{order.status}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableWrap>
        </TabsContent>

        <TabsContent value="customers">
          <TableWrap title="Customers">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Tier</TableHead>
                  <TableHead>Total orders</TableHead>
                  <TableHead>Last order</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {customers.map((customer) => (
                  <TableRow key={customer.id}>
                    <TableCell>{customer.name}</TableCell>
                    <TableCell>{customer.email}</TableCell>
                    <TableCell>{customer.tier}</TableCell>
                    <TableCell>{customer.totalOrders}</TableCell>
                    <TableCell>{formatDate(customer.lastOrderAt)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableWrap>
        </TabsContent>
      </Tabs>
    </section>
  )
}

function DashboardCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
      <p className="text-[0.68rem] uppercase tracking-[0.32em] text-ink-300">{label}</p>
      <p className="mt-4 font-display text-4xl text-white">{value}</p>
    </div>
  )
}

function TableWrap({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
      <h2 className="font-display text-3xl text-white">{title}</h2>
      <div className="mt-5">{children}</div>
    </div>
  )
}

function FormCard({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-4 rounded-[28px] border border-white/10 bg-white/5 p-6">
      <h2 className="font-display text-3xl text-white">{title}</h2>
      {children}
    </div>
  )
}

function InternalInput({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string
  value: string
  onChange: (value: string) => void
  type?: string
}) {
  return (
    <div className="space-y-2">
      <label className="text-xs uppercase tracking-[0.32em] text-ink-300">{label}</label>
      <Input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="border-white/10 bg-black/20 text-white placeholder:text-ink-300"
      />
    </div>
  )
}

function InternalTextarea({
  label,
  value,
  onChange,
  className,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  className?: string
}) {
  return (
    <div className={className}>
      <label className="text-xs uppercase tracking-[0.32em] text-ink-300">{label}</label>
      <Textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 min-h-28 border-white/10 bg-black/20 text-white placeholder:text-ink-300"
      />
    </div>
  )
}

function updateSlot(
  id: string,
  patch: Partial<FeaturedSlot>,
  setSlotDrafts: React.Dispatch<React.SetStateAction<FeaturedSlot[]>>
) {
  setSlotDrafts((current) =>
    current.map((slot) => (slot.id === id ? { ...slot, ...patch } : slot))
  )
}
