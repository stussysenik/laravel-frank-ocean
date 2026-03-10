import "./App.css"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { LoadingState } from "@/components/site/primitives"
import { RouterProvider, createBrowserRouter } from "react-router-dom"
import { Toaster } from "sonner"
import { SiteShell } from "@/components/site/site-shell"
import { Suspense, lazy, type ComponentType } from "react"

const HomePage = lazy(() => import("@/routes/home-page").then((module) => ({ default: module.HomePage })))
const MusicPage = lazy(() => import("@/routes/music-page").then((module) => ({ default: module.MusicPage })))
const ReleasePage = lazy(() => import("@/routes/release-page").then((module) => ({ default: module.ReleasePage })))
const ShopPage = lazy(() => import("@/routes/shop-page").then((module) => ({ default: module.ShopPage })))
const ProductPage = lazy(() => import("@/routes/product-page").then((module) => ({ default: module.ProductPage })))
const JournalPage = lazy(() => import("@/routes/journal-page").then((module) => ({ default: module.JournalPage })))
const JournalEntryPage = lazy(() => import("@/routes/journal-entry-page").then((module) => ({ default: module.JournalEntryPage })))
const CartPage = lazy(() => import("@/routes/cart-page").then((module) => ({ default: module.CartPage })))
const CheckoutPage = lazy(() => import("@/routes/checkout-page").then((module) => ({ default: module.CheckoutPage })))
const AccountPage = lazy(() => import("@/routes/account-page").then((module) => ({ default: module.AccountPage })))
const InternalPage = lazy(() => import("@/routes/internal-page").then((module) => ({ default: module.InternalPage })))
const NotFoundPage = lazy(() => import("@/routes/not-found-page").then((module) => ({ default: module.NotFoundPage })))

function lazyRoute(Component: ComponentType) {
  return (
    <Suspense fallback={<LoadingState label="Loading route" />}>
      <Component />
    </Suspense>
  )
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <SiteShell />,
    children: [
      { index: true, element: lazyRoute(HomePage) },
      { path: "music", element: lazyRoute(MusicPage) },
      { path: "music/:slug", element: lazyRoute(ReleasePage) },
      { path: "shop", element: lazyRoute(ShopPage) },
      { path: "shop/:slug", element: lazyRoute(ProductPage) },
      { path: "journal", element: lazyRoute(JournalPage) },
      { path: "journal/:slug", element: lazyRoute(JournalEntryPage) },
      { path: "cart", element: lazyRoute(CartPage) },
      { path: "checkout", element: lazyRoute(CheckoutPage) },
      { path: "account", element: lazyRoute(AccountPage) },
      { path: "internal", element: lazyRoute(InternalPage) },
      { path: "*", element: lazyRoute(NotFoundPage) },
    ],
  },
])

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      refetchOnWindowFocus: false,
    },
  },
})

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "rgba(8, 9, 13, 0.96)",
            color: "#f4efe8",
            border: "1px solid rgba(255,255,255,0.12)",
          },
        }}
      />
    </QueryClientProvider>
  )
}

export default App
