export type InventoryState = "in-stock" | "limited" | "preorder" | "sold-out"

export interface ArtistLink {
  label: string
  url: string
}

export interface ArtistProfile {
  name: string
  handle: string
  location: string
  summary: string
  statement: string
  heroMedia: string[]
  streamingLinks: ArtistLink[]
}

export interface Credit {
  role: string
  name: string
}

export interface Track {
  id: string
  title: string
  duration: string
  lyricsSnippet?: string
  explicit?: boolean
}

export interface Release {
  id: string
  slug: string
  title: string
  era: string
  year: number
  type: "Album" | "EP" | "Single"
  status: "Out now" | "Coming soon"
  coverImage: string
  heroImage: string
  description: string
  highlight: string
  mood: string[]
  credits: Credit[]
  tracks: Track[]
  streamingLinks: ArtistLink[]
  relatedProductSlugs: string[]
}

export interface Variant {
  id: string
  name: string
  format: string
  price: number
  stock: number
}

export interface Product {
  id: string
  slug: string
  title: string
  category: "Vinyl" | "Apparel" | "Print" | "Accessory"
  collection: string
  description: string
  detail: string
  price: number
  compareAtPrice?: number
  badge?: string
  heroImage: string
  gallery: string[]
  inventoryState: InventoryState
  materials: string[]
  shippingNote: string
  relatedReleaseSlug?: string
  featured?: boolean
  variants: Variant[]
}

export interface JournalEntry {
  id: string
  slug: string
  title: string
  category: string
  excerpt: string
  image: string
  publishedAt: string
  relatedReleaseSlug?: string
  content: string[]
}

export interface CartLine {
  id: string
  productId: string
  variantId: string
  slug: string
  title: string
  variantName: string
  image: string
  quantity: number
  unitPrice: number
  inventoryState: InventoryState
}

export interface Cart {
  currency: "USD"
  lines: CartLine[]
  subtotal: number
  itemCount: number
}

export interface ShippingOption {
  id: string
  label: string
  estimate: string
  price: number
}

export interface CheckoutDraft {
  email: string
  firstName: string
  lastName: string
  address1: string
  city: string
  postalCode: string
  country: string
  shippingOptionId: string
  promoCode: string
  notes: string
  paymentState: "idle" | "processing" | "confirmed"
}

export interface CheckoutSummary {
  subtotal: number
  shipping: number
  tax: number
  discount: number
  total: number
}

export interface Order {
  id: string
  createdAt: string
  customerName: string
  email: string
  items: number
  total: number
  status: "Awaiting fulfillment" | "Packed" | "Shipped"
}

export interface CustomerProfile {
  id: string
  name: string
  email: string
  tier: "Listener" | "Collector" | "Archive"
  totalOrders: number
  lastOrderAt: string
}

export interface FeaturedSlot {
  id: string
  eyebrow: string
  headline: string
  body: string
  ctaLabel: string
  ctaHref: string
  entityType: "release" | "product" | "journal"
  entitySlug: string
}

export interface HomeContent {
  heroSlot: FeaturedSlot
  featureSlots: FeaturedSlot[]
}

export interface InternalState {
  products: Product[]
  releases: Release[]
  journalEntries: JournalEntry[]
  featuredSlots: FeaturedSlot[]
}

export interface InternalDashboard {
  liveProducts: number
  liveReleases: number
  featuredDrops: number
  queuedOrders: number
  repeatCustomers: number
}
