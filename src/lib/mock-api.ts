import {
  artistProfile,
  defaultCheckoutDraft,
  internalSeedState,
  seededCustomers,
  seededOrders,
  shippingOptions,
} from "@/data/mock-data"
import type {
  Cart,
  CartLine,
  CheckoutDraft,
  CheckoutSummary,
  FeaturedSlot,
  HomeContent,
  InternalDashboard,
  InternalState,
  JournalEntry,
  Order,
  Product,
  Release,
} from "@/types/domain"

const CART_KEY = "aster-vale-cart"
const CHECKOUT_KEY = "aster-vale-checkout"
const INTERNAL_KEY = "aster-vale-internal"
const ORDERS_KEY = "aster-vale-orders"
const CUSTOMERS_KEY = "aster-vale-customers"

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T
}

function delay<T>(value: T, ms = 140): Promise<T> {
  return new Promise((resolve) => {
    window.setTimeout(() => resolve(clone(value)), ms)
  })
}

function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") {
    return clone(fallback)
  }

  const raw = window.localStorage.getItem(key)

  if (!raw) {
    return clone(fallback)
  }

  try {
    return JSON.parse(raw) as T
  } catch {
    return clone(fallback)
  }
}

function writeStorage<T>(key: string, value: T) {
  if (typeof window === "undefined") {
    return
  }

  window.localStorage.setItem(key, JSON.stringify(value))
}

function getInternalStateSync() {
  const state = readStorage(INTERNAL_KEY, internalSeedState)

  if (typeof window !== "undefined" && !window.localStorage.getItem(INTERNAL_KEY)) {
    writeStorage(INTERNAL_KEY, state)
  }

  return state
}

function getOrdersSync() {
  const orders = readStorage(ORDERS_KEY, seededOrders)

  if (typeof window !== "undefined" && !window.localStorage.getItem(ORDERS_KEY)) {
    writeStorage(ORDERS_KEY, orders)
  }

  return orders
}

function getCustomersSync() {
  const customers = readStorage(CUSTOMERS_KEY, seededCustomers)

  if (typeof window !== "undefined" && !window.localStorage.getItem(CUSTOMERS_KEY)) {
    writeStorage(CUSTOMERS_KEY, customers)
  }

  return customers
}

function computeCart(lines: CartLine[]): Cart {
  const subtotal = lines.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0)
  const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0)

  return {
    currency: "USD",
    lines,
    subtotal,
    itemCount,
  }
}

function getCartSync() {
  const cart = readStorage<Cart>(CART_KEY, computeCart([]))

  if (typeof window !== "undefined" && !window.localStorage.getItem(CART_KEY)) {
    writeStorage(CART_KEY, cart)
  }

  return cart
}

function getCheckoutSync() {
  const checkout = readStorage<CheckoutDraft>(CHECKOUT_KEY, defaultCheckoutDraft)

  if (typeof window !== "undefined" && !window.localStorage.getItem(CHECKOUT_KEY)) {
    writeStorage(CHECKOUT_KEY, checkout)
  }

  return checkout
}

function getProductLookup(products: Product[]) {
  return new Map(products.map((product) => [product.id, product]))
}

function findProductBySlug(products: Product[], slug: string) {
  return products.find((product) => product.slug === slug) ?? null
}

function findReleaseBySlug(releases: Release[], slug: string) {
  return releases.find((release) => release.slug === slug) ?? null
}

export function getArtistProfile() {
  return delay(artistProfile)
}

export async function getHomeContent() {
  const state = getInternalStateSync()
  const [heroSlot, ...featureSlots] = state.featuredSlots

  const content: HomeContent = {
    heroSlot,
    featureSlots,
  }

  return delay(content)
}

export async function getReleases() {
  return delay(getInternalStateSync().releases)
}

export async function getReleaseBySlug(slug: string) {
  const release = findReleaseBySlug(getInternalStateSync().releases, slug)
  return delay(release)
}

export async function getProducts() {
  return delay(getInternalStateSync().products)
}

export async function getProductBySlug(slug: string) {
  const product = findProductBySlug(getInternalStateSync().products, slug)
  return delay(product)
}

export async function getJournalEntries() {
  return delay(getInternalStateSync().journalEntries)
}

export async function getJournalEntryBySlug(slug: string) {
  const entry =
    getInternalStateSync().journalEntries.find((journalEntry) => journalEntry.slug === slug) ??
    null

  return delay(entry)
}

export async function getCart() {
  return delay(getCartSync())
}

export async function addCartLine(input: {
  productId: string
  variantId: string
  quantity: number
}) {
  const state = getInternalStateSync()
  const productLookup = getProductLookup(state.products)
  const product = productLookup.get(input.productId)

  if (!product) {
    throw new Error("Product not found.")
  }

  const variant = product.variants.find((item) => item.id === input.variantId)

  if (!variant) {
    throw new Error("Variant not found.")
  }

  const cart = getCartSync()
  const lines = [...cart.lines]
  const existingIndex = lines.findIndex(
    (line) => line.productId === input.productId && line.variantId === input.variantId
  )

  if (existingIndex >= 0) {
    lines[existingIndex] = {
      ...lines[existingIndex],
      quantity: Math.min(lines[existingIndex].quantity + input.quantity, 9),
    }
  } else {
    lines.unshift({
      id: `${input.productId}-${input.variantId}`,
      productId: product.id,
      variantId: variant.id,
      slug: product.slug,
      title: product.title,
      variantName: variant.name,
      image: product.heroImage,
      quantity: input.quantity,
      unitPrice: variant.price,
      inventoryState: product.inventoryState,
    })
  }

  const nextCart = computeCart(lines)
  writeStorage(CART_KEY, nextCart)

  return delay(nextCart)
}

export async function updateCartLine(input: { lineId: string; quantity: number }) {
  const cart = getCartSync()
  const nextLines = cart.lines
    .map((line) =>
      line.id === input.lineId
        ? {
            ...line,
            quantity: Math.max(0, Math.min(input.quantity, 9)),
          }
        : line
    )
    .filter((line) => line.quantity > 0)

  const nextCart = computeCart(nextLines)
  writeStorage(CART_KEY, nextCart)

  return delay(nextCart)
}

export async function removeCartLine(lineId: string) {
  const cart = getCartSync()
  const nextCart = computeCart(cart.lines.filter((line) => line.id !== lineId))
  writeStorage(CART_KEY, nextCart)

  return delay(nextCart)
}

export async function clearCart() {
  const nextCart = computeCart([])
  writeStorage(CART_KEY, nextCart)
  return delay(nextCart)
}

export async function getShippingOptions() {
  return delay(shippingOptions)
}

export async function getCheckoutDraft() {
  return delay(getCheckoutSync())
}

export async function updateCheckoutDraft(patch: Partial<CheckoutDraft>) {
  const nextDraft = {
    ...getCheckoutSync(),
    ...patch,
  }

  writeStorage(CHECKOUT_KEY, nextDraft)

  return delay(nextDraft)
}

export async function getCheckoutSummary(): Promise<CheckoutSummary> {
  const cart = getCartSync()
  const checkout = getCheckoutSync()
  const shipping =
    shippingOptions.find((option) => option.id === checkout.shippingOptionId)?.price ??
    shippingOptions[0].price
  const discount = checkout.promoCode.trim().toUpperCase() === "AFTERGLOW10"
    ? Math.round(cart.subtotal * 0.1)
    : 0
  const taxableAmount = Math.max(cart.subtotal - discount, 0)
  const tax = Math.round(taxableAmount * 0.075)

  return delay({
    subtotal: cart.subtotal,
    shipping,
    tax,
    discount,
    total: taxableAmount + shipping + tax,
  })
}

export async function submitMockPayment() {
  const cart = getCartSync()
  const checkout = getCheckoutSync()
  const summary = await getCheckoutSummary()
  const customerName = `${checkout.firstName} ${checkout.lastName}`.trim()

  const nextOrder: Order = {
    id: `AV-${Math.floor(1000 + Math.random() * 9000)}`,
    createdAt: new Date().toISOString(),
    customerName: customerName || "Guest Listener",
    email: checkout.email,
    items: cart.itemCount,
    total: summary.total,
    status: "Awaiting fulfillment",
  }

  const nextOrders = [nextOrder, ...getOrdersSync()]
  writeStorage(ORDERS_KEY, nextOrders)

  if (checkout.email) {
    const customers = getCustomersSync()
    const existingIndex = customers.findIndex((customer) => customer.email === checkout.email)

    if (existingIndex >= 0) {
      customers[existingIndex] = {
        ...customers[existingIndex],
        name: customerName || customers[existingIndex].name,
        totalOrders: customers[existingIndex].totalOrders + 1,
        lastOrderAt: nextOrder.createdAt,
      }
    } else {
      customers.unshift({
        id: `customer-${crypto.randomUUID()}`,
        name: customerName || "Guest Listener",
        email: checkout.email,
        tier: "Listener",
        totalOrders: 1,
        lastOrderAt: nextOrder.createdAt,
      })
    }

    writeStorage(CUSTOMERS_KEY, customers)
  }

  writeStorage(CART_KEY, computeCart([]))
  writeStorage(CHECKOUT_KEY, {
    ...defaultCheckoutDraft,
    country: checkout.country,
    paymentState: "confirmed",
  })

  return delay(nextOrder, 480)
}

export async function getLastOrder() {
  return delay(getOrdersSync()[0] ?? null)
}

export async function getInternalDashboard() {
  const state = getInternalStateSync()
  const orders = getOrdersSync()
  const customers = getCustomersSync()

  const dashboard: InternalDashboard = {
    liveProducts: state.products.length,
    liveReleases: state.releases.length,
    featuredDrops: state.featuredSlots.length,
    queuedOrders: orders.filter((order) => order.status === "Awaiting fulfillment").length,
    repeatCustomers: customers.filter((customer) => customer.totalOrders > 1).length,
  }

  return delay(dashboard)
}

export async function listInternalProducts() {
  return delay(getInternalStateSync().products)
}

export async function listInternalReleases() {
  return delay(getInternalStateSync().releases)
}

export async function listFeaturedSlots() {
  return delay(getInternalStateSync().featuredSlots)
}

export async function listOrders() {
  return delay(getOrdersSync())
}

export async function listCustomers() {
  return delay(getCustomersSync())
}

export async function saveInternalProduct(input: Product) {
  const state = getInternalStateSync()
  const nextProducts = state.products.map((product) =>
    product.id === input.id ? input : product
  )

  const nextState: InternalState = {
    ...state,
    products: nextProducts,
  }

  writeStorage(INTERNAL_KEY, nextState)

  return delay(input)
}

export async function saveInternalRelease(input: Release) {
  const state = getInternalStateSync()
  const nextReleases = state.releases.map((release) =>
    release.id === input.id ? input : release
  )

  const nextState: InternalState = {
    ...state,
    releases: nextReleases,
  }

  writeStorage(INTERNAL_KEY, nextState)

  return delay(input)
}

export async function saveFeaturedSlots(slots: FeaturedSlot[]) {
  const state = getInternalStateSync()
  const nextState: InternalState = {
    ...state,
    featuredSlots: slots,
  }

  writeStorage(INTERNAL_KEY, nextState)

  return delay(slots)
}

export async function resolveFeaturedEntity(slot: FeaturedSlot) {
  const state = getInternalStateSync()

  switch (slot.entityType) {
    case "product":
      return delay(findProductBySlug(state.products, slot.entitySlug))
    case "release":
      return delay(findReleaseBySlug(state.releases, slot.entitySlug))
    case "journal":
      return delay(
        state.journalEntries.find((entry) => entry.slug === slot.entitySlug) ?? null
      )
    default:
      return delay<Release | Product | JournalEntry | null>(null)
  }
}

export async function resetMockState() {
  writeStorage(INTERNAL_KEY, internalSeedState)
  writeStorage(ORDERS_KEY, seededOrders)
  writeStorage(CUSTOMERS_KEY, seededCustomers)
  writeStorage(CART_KEY, computeCart([]))
  writeStorage(CHECKOUT_KEY, defaultCheckoutDraft)

  return delay(true)
}
