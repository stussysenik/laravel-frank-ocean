import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import {
  addCartLine,
  clearCart,
  getArtistProfile,
  getCart,
  getCheckoutDraft,
  getCheckoutSummary,
  getHomeContent,
  getJournalEntries,
  getJournalEntryBySlug,
  getLastOrder,
  getProductBySlug,
  getProducts,
  getReleaseBySlug,
  getReleases,
  getShippingOptions,
  getInternalDashboard,
  listCustomers,
  listFeaturedSlots,
  listInternalProducts,
  listInternalReleases,
  listOrders,
  removeCartLine,
  resetMockState,
  saveFeaturedSlots,
  saveInternalProduct,
  saveInternalRelease,
  submitMockPayment,
  updateCartLine,
  updateCheckoutDraft,
} from "@/lib/mock-api"
import type { CheckoutDraft, FeaturedSlot, Product, Release } from "@/types/domain"

export function useArtistProfile() {
  return useQuery({
    queryKey: ["artist-profile"],
    queryFn: getArtistProfile,
  })
}

export function useHomeContent() {
  return useQuery({
    queryKey: ["home-content"],
    queryFn: getHomeContent,
  })
}

export function useReleases() {
  return useQuery({
    queryKey: ["releases"],
    queryFn: getReleases,
  })
}

export function useRelease(slug: string) {
  return useQuery({
    queryKey: ["release", slug],
    queryFn: () => getReleaseBySlug(slug),
  })
}

export function useProducts() {
  return useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  })
}

export function useProduct(slug: string) {
  return useQuery({
    queryKey: ["product", slug],
    queryFn: () => getProductBySlug(slug),
  })
}

export function useJournalEntries() {
  return useQuery({
    queryKey: ["journal"],
    queryFn: getJournalEntries,
  })
}

export function useJournalEntry(slug: string) {
  return useQuery({
    queryKey: ["journal", slug],
    queryFn: () => getJournalEntryBySlug(slug),
  })
}

export function useCart() {
  const queryClient = useQueryClient()

  const cartQuery = useQuery({
    queryKey: ["cart"],
    queryFn: getCart,
  })

  const syncCart = (cart: Awaited<ReturnType<typeof getCart>>) => {
    queryClient.setQueryData(["cart"], cart)
    queryClient.invalidateQueries({ queryKey: ["checkout-summary"] })
  }

  const addLineMutation = useMutation({
    mutationFn: addCartLine,
    onSuccess: syncCart,
  })

  const updateLineMutation = useMutation({
    mutationFn: updateCartLine,
    onSuccess: syncCart,
  })

  const removeLineMutation = useMutation({
    mutationFn: removeCartLine,
    onSuccess: syncCart,
  })

  const clearCartMutation = useMutation({
    mutationFn: clearCart,
    onSuccess: syncCart,
  })

  return {
    ...cartQuery,
    addLine: addLineMutation.mutateAsync,
    updateLine: updateLineMutation.mutateAsync,
    removeLine: removeLineMutation.mutateAsync,
    clearAll: clearCartMutation.mutateAsync,
    isMutating:
      addLineMutation.isPending ||
      updateLineMutation.isPending ||
      removeLineMutation.isPending ||
      clearCartMutation.isPending,
  }
}

export function useCheckout() {
  const queryClient = useQueryClient()

  const draftQuery = useQuery({
    queryKey: ["checkout-draft"],
    queryFn: getCheckoutDraft,
  })

  const shippingQuery = useQuery({
    queryKey: ["shipping-options"],
    queryFn: getShippingOptions,
  })

  const summaryQuery = useQuery({
    queryKey: ["checkout-summary"],
    queryFn: getCheckoutSummary,
  })

  const updateDraftMutation = useMutation({
    mutationFn: (patch: Partial<CheckoutDraft>) => updateCheckoutDraft(patch),
    onSuccess: (draft) => {
      queryClient.setQueryData(["checkout-draft"], draft)
      queryClient.invalidateQueries({ queryKey: ["checkout-summary"] })
    },
  })

  const submitPaymentMutation = useMutation({
    mutationFn: submitMockPayment,
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["cart"] }),
        queryClient.invalidateQueries({ queryKey: ["checkout-draft"] }),
        queryClient.invalidateQueries({ queryKey: ["checkout-summary"] }),
        queryClient.invalidateQueries({ queryKey: ["orders"] }),
        queryClient.invalidateQueries({ queryKey: ["customers"] }),
        queryClient.invalidateQueries({ queryKey: ["last-order"] }),
        queryClient.invalidateQueries({ queryKey: ["internal-dashboard"] }),
      ])
    },
  })

  return {
    draftQuery,
    shippingQuery,
    summaryQuery,
    updateDraft: updateDraftMutation.mutateAsync,
    submitPayment: submitPaymentMutation.mutateAsync,
    isSaving: updateDraftMutation.isPending || submitPaymentMutation.isPending,
  }
}

export function useLastOrder() {
  return useQuery({
    queryKey: ["last-order"],
    queryFn: getLastOrder,
  })
}

export function useInternalData() {
  const queryClient = useQueryClient()

  const dashboardQuery = useQuery({
    queryKey: ["internal-dashboard"],
    queryFn: getInternalDashboard,
  })

  const productsQuery = useQuery({
    queryKey: ["internal-products"],
    queryFn: listInternalProducts,
  })

  const releasesQuery = useQuery({
    queryKey: ["internal-releases"],
    queryFn: listInternalReleases,
  })

  const slotsQuery = useQuery({
    queryKey: ["featured-slots"],
    queryFn: listFeaturedSlots,
  })

  const ordersQuery = useQuery({
    queryKey: ["orders"],
    queryFn: listOrders,
  })

  const customersQuery = useQuery({
    queryKey: ["customers"],
    queryFn: listCustomers,
  })

  const refreshStorefront = async () => {
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ["products"] }),
      queryClient.invalidateQueries({ queryKey: ["releases"] }),
      queryClient.invalidateQueries({ queryKey: ["home-content"] }),
      queryClient.invalidateQueries({ queryKey: ["journal"] }),
      queryClient.invalidateQueries({ queryKey: ["internal-dashboard"] }),
      queryClient.invalidateQueries({ queryKey: ["internal-products"] }),
      queryClient.invalidateQueries({ queryKey: ["internal-releases"] }),
      queryClient.invalidateQueries({ queryKey: ["featured-slots"] }),
    ])
  }

  const saveProductMutation = useMutation({
    mutationFn: (product: Product) => saveInternalProduct(product),
    onSuccess: refreshStorefront,
  })

  const saveReleaseMutation = useMutation({
    mutationFn: (release: Release) => saveInternalRelease(release),
    onSuccess: refreshStorefront,
  })

  const saveSlotsMutation = useMutation({
    mutationFn: (slots: FeaturedSlot[]) => saveFeaturedSlots(slots),
    onSuccess: refreshStorefront,
  })

  const resetMutation = useMutation({
    mutationFn: resetMockState,
    onSuccess: async () => {
      await Promise.all([
        refreshStorefront(),
        queryClient.invalidateQueries({ queryKey: ["cart"] }),
        queryClient.invalidateQueries({ queryKey: ["checkout-draft"] }),
        queryClient.invalidateQueries({ queryKey: ["checkout-summary"] }),
        queryClient.invalidateQueries({ queryKey: ["orders"] }),
        queryClient.invalidateQueries({ queryKey: ["customers"] }),
      ])
    },
  })

  return {
    dashboardQuery,
    productsQuery,
    releasesQuery,
    slotsQuery,
    ordersQuery,
    customersQuery,
    saveProduct: saveProductMutation.mutateAsync,
    saveRelease: saveReleaseMutation.mutateAsync,
    saveSlots: saveSlotsMutation.mutateAsync,
    resetState: resetMutation.mutateAsync,
    isSaving:
      saveProductMutation.isPending ||
      saveReleaseMutation.isPending ||
      saveSlotsMutation.isPending ||
      resetMutation.isPending,
  }
}
