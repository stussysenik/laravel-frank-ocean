import type {
  ArtistProfile,
  CheckoutDraft,
  CustomerProfile,
  FeaturedSlot,
  InternalState,
  JournalEntry,
  Order,
  Product,
  Release,
  ShippingOption,
} from "@/types/domain"

export const artistProfile: ArtistProfile = {
  name: "Aster Vale",
  handle: "@astervale",
  location: "Los Angeles / Lagos / Internet radio",
  summary:
    "An artist storefront package for records, objects, notes, and after-hours transmissions.",
  statement:
    "Aster Vale moves between midnight R&B, collage cinema, and tightly produced drops. The storefront is built like a living archive: releases, objects, field notes, and rituals around each era.",
  heroMedia: ["/images/hero-interview.jpg", "/images/frank-magazines.jpg"],
  streamingLinks: [
    { label: "Spotify", url: "https://open.spotify.com" },
    { label: "Apple Music", url: "https://music.apple.com" },
    { label: "YouTube", url: "https://youtube.com" },
    { label: "Bandcamp", url: "https://bandcamp.com" },
  ],
}

export const releases: Release[] = [
  {
    id: "release-afterglow",
    slug: "afterglow-radio",
    title: "Afterglow Radio",
    era: "Studio Album",
    year: 2026,
    type: "Album",
    status: "Out now",
    coverImage: "/images/channel-orange-cover.jpg",
    heroImage: "/images/hero-interview.jpg",
    description:
      "A widescreen album built from room mics, ocean static, and downtown choir textures. Every track leans into motion between intimacy and city-scale pressure.",
    highlight:
      "The flagship release anchors the storefront with music, objects, film stills, and lyric fragments.",
    mood: ["humid neon", "night drives", "private confessionals"],
    credits: [
      { role: "Written by", name: "Aster Vale" },
      { role: "Production", name: "Cinder Room" },
      { role: "Creative direction", name: "North Sea Studio" },
    ],
    tracks: [
      {
        id: "track-glasshouse",
        title: "Glasshouse",
        duration: "03:18",
        lyricsSnippet: "Your light still stains the ceiling.",
      },
      {
        id: "track-pager",
        title: "Pager Frequency",
        duration: "04:12",
        explicit: true,
        lyricsSnippet: "Static in the speaker like a prayer.",
      },
      {
        id: "track-tide",
        title: "Tide Atlas",
        duration: "05:06",
      },
      {
        id: "track-mercy",
        title: "Mercy Ribbon",
        duration: "03:44",
      },
    ],
    streamingLinks: [
      { label: "Listen on Spotify", url: "https://open.spotify.com" },
      { label: "Listen on Apple Music", url: "https://music.apple.com" },
      { label: "Watch visualizer", url: "https://youtube.com" },
    ],
    relatedProductSlugs: [
      "afterglow-vinyl",
      "radio-hoodie",
      "night-still-poster",
    ],
  },
  {
    id: "release-drift",
    slug: "cay-line",
    title: "Cay Line",
    era: "Single",
    year: 2025,
    type: "Single",
    status: "Out now",
    coverImage: "/images/cayendo-label.jpg",
    heroImage: "/images/artwork-1.jpg",
    description:
      "A bare-room confession carried by nylon guitar and one sub pulse.",
    highlight:
      "A stripped single used in the package as the template for standalone rollouts.",
    mood: ["minimal", "salt air", "closer than close"],
    credits: [
      { role: "Written by", name: "Aster Vale" },
      { role: "Production", name: "Foamline" },
    ],
    tracks: [
      {
        id: "track-cay-line",
        title: "Cay Line",
        duration: "02:57",
        lyricsSnippet: "The harbor went quiet when you left.",
      },
    ],
    streamingLinks: [
      { label: "Open single", url: "https://open.spotify.com" },
      { label: "Watch film", url: "https://youtube.com" },
    ],
    relatedProductSlugs: ["waves-seven-inch", "white-room-zine"],
  },
  {
    id: "release-dear",
    slug: "dear-room",
    title: "Dear Room",
    era: "Single",
    year: 2025,
    type: "Single",
    status: "Coming soon",
    coverImage: "/images/dear-april-label.jpg",
    heroImage: "/images/artwork-2.jpg",
    description:
      "Soft percussion and voice memos that blur demo and finished song.",
    highlight:
      "A pre-release landing template with waitlist capture and supporting editorial.",
    mood: ["demo intimacy", "dawn", "quiet pressure"],
    credits: [
      { role: "Written by", name: "Aster Vale" },
      { role: "Mix", name: "A. Reyes" },
    ],
    tracks: [
      {
        id: "track-dear-room",
        title: "Dear Room",
        duration: "03:31",
      },
    ],
    streamingLinks: [
      { label: "Pre-save", url: "https://open.spotify.com" },
      { label: "Preview clip", url: "https://youtube.com" },
    ],
    relatedProductSlugs: ["linen-tee", "night-still-poster"],
  },
]

export const products: Product[] = [
  {
    id: "product-afterglow-vinyl",
    slug: "afterglow-vinyl",
    title: "Afterglow Radio Vinyl",
    category: "Vinyl",
    collection: "Album Release",
    description:
      "Double LP with mirrored sleeve, lyric booklet, and printed inner notes.",
    detail:
      "Built as the flagship PDP template: multi-image gallery, variant formats, inventory state, and cross-sells tied back to a release page.",
    price: 58,
    compareAtPrice: 72,
    badge: "Flagship drop",
    heroImage: "/images/vinyl-channel-orange.jpg",
    gallery: [
      "/images/channel-orange-cover.jpg",
      "/images/vinyl-channel-orange.jpg",
      "/images/hero-interview.jpg",
    ],
    inventoryState: "limited",
    materials: ["180g vinyl", "gatefold sleeve", "lyric foldout"],
    shippingNote: "Ships in 3-5 business days from Los Angeles.",
    relatedReleaseSlug: "afterglow-radio",
    featured: true,
    variants: [
      { id: "ag-black", name: "Black vinyl", format: "LP", price: 58, stock: 14 },
      { id: "ag-smoke", name: "Smoke vinyl", format: "LP", price: 64, stock: 6 },
    ],
  },
  {
    id: "product-radio-hoodie",
    slug: "radio-hoodie",
    title: "Radio Club Hoodie",
    category: "Apparel",
    collection: "Studio Uniforms",
    description:
      "Heavyweight hoodie with tonal front embroidery and oversized back print.",
    detail:
      "Used to demonstrate apparel variants, limited sizing, and editorial merchandising.",
    price: 92,
    badge: "New uniform",
    heroImage: "/images/artwork-3.jpg",
    gallery: ["/images/artwork-3.jpg", "/images/frank-magazines.jpg"],
    inventoryState: "in-stock",
    materials: ["500gsm fleece", "oversized fit", "garment dyed"],
    shippingNote: "Allow one week for garment finishing.",
    relatedReleaseSlug: "afterglow-radio",
    featured: true,
    variants: [
      { id: "hoodie-s", name: "Small", format: "Size", price: 92, stock: 8 },
      { id: "hoodie-m", name: "Medium", format: "Size", price: 92, stock: 11 },
      { id: "hoodie-l", name: "Large", format: "Size", price: 92, stock: 7 },
    ],
  },
  {
    id: "product-night-still-poster",
    slug: "night-still-poster",
    title: "Night Still Poster",
    category: "Print",
    collection: "Campaign Stills",
    description:
      "Archival offset print from the album film still campaign, numbered open edition.",
    detail:
      "Poster and print products give the package a lower-friction collectible tier.",
    price: 34,
    heroImage: "/images/blonded-vote-poster.jpg",
    gallery: ["/images/blonded-vote-poster.jpg", "/images/bdc-due-date.jpg"],
    inventoryState: "in-stock",
    materials: ["18 x 24 in", "archival matte stock", "numbered"],
    shippingNote: "Ships rolled in a crush-proof tube.",
    relatedReleaseSlug: "afterglow-radio",
    variants: [
      { id: "poster-standard", name: "Standard", format: "Poster", price: 34, stock: 50 },
      { id: "poster-signed", name: "Signed", format: "Poster", price: 58, stock: 12 },
    ],
  },
  {
    id: "product-waves-seven-inch",
    slug: "waves-seven-inch",
    title: "Cay Line 7-inch",
    category: "Vinyl",
    collection: "Singles",
    description:
      "Lathe-cut single with alternate artwork and etched B-side.",
    detail:
      "Single-format release merch for standalone song pages and preorder flows.",
    price: 26,
    badge: "Preorder",
    heroImage: "/images/cayendo-label.jpg",
    gallery: ["/images/cayendo-label.jpg", "/images/artwork-1.jpg"],
    inventoryState: "preorder",
    materials: ["7-inch clear", "etched B-side", "mail order only"],
    shippingNote: "Estimated ship date: April 2026.",
    relatedReleaseSlug: "cay-line",
    featured: true,
    variants: [
      { id: "waves-clear", name: "Clear", format: "7-inch", price: 26, stock: 25 },
      { id: "waves-cloud", name: "Cloud", format: "7-inch", price: 29, stock: 10 },
    ],
  },
  {
    id: "product-white-room-zine",
    slug: "white-room-zine",
    title: "White Room Zine",
    category: "Accessory",
    collection: "Archive Desk",
    description:
      "Forty-page process journal with contact sheets, lyrics, and release ephemera.",
    detail:
      "Good showcase for editorial-commerce crossover and low-price impulse add-ons.",
    price: 24,
    heroImage: "/images/frank-magazines.jpg",
    gallery: ["/images/frank-magazines.jpg", "/images/artwork-2.jpg"],
    inventoryState: "in-stock",
    materials: ["40 pages", "saddle stitch", "matte cover"],
    shippingNote: "Ships together with any apparel or vinyl order.",
    relatedReleaseSlug: "cay-line",
    variants: [
      { id: "zine-standard", name: "Issue 01", format: "Zine", price: 24, stock: 34 },
    ],
  },
  {
    id: "product-linen-tee",
    slug: "linen-tee",
    title: "Dear Room Linen Tee",
    category: "Apparel",
    collection: "Upcoming Release",
    description:
      "Soft boxy tee previewing the next single era with subtle chest graphic.",
    detail:
      "Upcoming-release apparel for a waitlist-driven launch sequence.",
    price: 48,
    heroImage: "/images/dear-april-label.jpg",
    gallery: ["/images/dear-april-label.jpg", "/images/artwork-2.jpg"],
    inventoryState: "sold-out",
    materials: ["washed cotton", "boxy fit", "screen printed"],
    shippingNote: "Restock list opens once the single is announced.",
    relatedReleaseSlug: "dear-room",
    variants: [
      { id: "tee-m", name: "Medium", format: "Size", price: 48, stock: 0 },
      { id: "tee-l", name: "Large", format: "Size", price: 48, stock: 0 },
    ],
  },
]

export const journalEntries: JournalEntry[] = [
  {
    id: "journal-nocturne-notes",
    slug: "nocturne-notes",
    title: "Nocturne Notes",
    category: "Studio Log",
    excerpt:
      "How the album moved from low-lit demos into a physical world of mirrored paper, radio IDs, and long-take visuals.",
    image: "/images/hero-interview.jpg",
    publishedAt: "2026-02-14",
    relatedReleaseSlug: "afterglow-radio",
    content: [
      "We built the record package the same way we built the songs: leave room for air, then place only what keeps glowing after midnight.",
      "The store is not just a shelf. It is the second body of an era. Posters, sleeves, film stills, and notes all carry the same temperature as the songs.",
      "In this package, journal entries sit beside products and releases so an artist can tell the whole story of a drop, not just list SKUs.",
    ],
  },
  {
    id: "journal-field-capture",
    slug: "field-capture",
    title: "Field Capture",
    category: "Photo Essay",
    excerpt:
      "Contact sheets from the single campaign, organized as a gallery-led editorial object.",
    image: "/images/artwork-1.jpg",
    publishedAt: "2025-11-08",
    relatedReleaseSlug: "cay-line",
    content: [
      "The campaign started with grain, salt, and too much wind. We kept the blur because the blur felt honest.",
      "Each frame maps cleanly into the storefront package as editorial content, homepage features, or collectible print objects.",
    ],
  },
  {
    id: "journal-soft-launch",
    slug: "soft-launch",
    title: "Soft Launch Rituals",
    category: "Archive",
    excerpt:
      "A launch checklist for slow-release worlds: teaser, waitlist, object, and final reveal.",
    image: "/images/bdc-due-date.jpg",
    publishedAt: "2026-03-01",
    relatedReleaseSlug: "dear-room",
    content: [
      "The package includes an internal feature-slot editor so the artist team can rotate what the audience sees first without touching code.",
      "Upcoming releases can live in a soft state: visible enough to build tension, hidden enough to keep the mystery intact.",
    ],
  },
]

export const featuredSlots: FeaturedSlot[] = [
  {
    id: "slot-hero",
    eyebrow: "Tonight's transmission",
    headline: "Afterglow Radio is live in the archive.",
    body:
      "Lead with the record, but let the objects, film stills, and notes carry equal weight.",
    ctaLabel: "Enter the album world",
    ctaHref: "/music/afterglow-radio",
    entityType: "release",
    entitySlug: "afterglow-radio",
  },
  {
    id: "slot-drop",
    eyebrow: "Drop of the week",
    headline: "Smoke vinyl and the Radio Club hoodie.",
    body:
      "Pair a hero product with a softer apparel piece for a merch story instead of a plain grid.",
    ctaLabel: "Browse the drop",
    ctaHref: "/shop/afterglow-vinyl",
    entityType: "product",
    entitySlug: "afterglow-vinyl",
  },
  {
    id: "slot-journal",
    eyebrow: "From the desk",
    headline: "Nocturne Notes",
    body:
      "An editorial layer gives the storefront more gravity than a standard merch page.",
    ctaLabel: "Read the notes",
    ctaHref: "/journal/nocturne-notes",
    entityType: "journal",
    entitySlug: "nocturne-notes",
  },
  {
    id: "slot-single",
    eyebrow: "Next signal",
    headline: "Dear Room is staged for a soft launch.",
    body:
      "Coming-soon releases, waitlist hooks, and related apparel are all first-class citizens in the package.",
    ctaLabel: "Open the single page",
    ctaHref: "/music/dear-room",
    entityType: "release",
    entitySlug: "dear-room",
  },
]

export const shippingOptions: ShippingOption[] = [
  { id: "standard", label: "Standard shipping", estimate: "3-5 business days", price: 8 },
  { id: "priority", label: "Priority shipping", estimate: "1-2 business days", price: 18 },
  { id: "international", label: "International", estimate: "6-10 business days", price: 24 },
]

export const defaultCheckoutDraft: CheckoutDraft = {
  email: "",
  firstName: "",
  lastName: "",
  address1: "",
  city: "",
  postalCode: "",
  country: "United States",
  shippingOptionId: "standard",
  promoCode: "",
  notes: "",
  paymentState: "idle",
}

export const seededOrders: Order[] = [
  {
    id: "AV-1038",
    createdAt: "2026-03-08T08:20:00.000Z",
    customerName: "Nia Harper",
    email: "nia@example.com",
    items: 2,
    total: 126,
    status: "Awaiting fulfillment",
  },
  {
    id: "AV-1037",
    createdAt: "2026-03-06T12:10:00.000Z",
    customerName: "Evan Cole",
    email: "evan@example.com",
    items: 1,
    total: 34,
    status: "Packed",
  },
]

export const seededCustomers: CustomerProfile[] = [
  {
    id: "customer-nia",
    name: "Nia Harper",
    email: "nia@example.com",
    tier: "Collector",
    totalOrders: 4,
    lastOrderAt: "2026-03-08T08:20:00.000Z",
  },
  {
    id: "customer-evan",
    name: "Evan Cole",
    email: "evan@example.com",
    tier: "Listener",
    totalOrders: 1,
    lastOrderAt: "2026-03-06T12:10:00.000Z",
  },
  {
    id: "customer-sol",
    name: "Sol Mercer",
    email: "sol@example.com",
    tier: "Archive",
    totalOrders: 7,
    lastOrderAt: "2026-02-18T14:30:00.000Z",
  },
]

export const internalSeedState: InternalState = {
  products,
  releases,
  journalEntries,
  featuredSlots,
}
