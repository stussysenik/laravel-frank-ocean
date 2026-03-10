import { EmptyCollection } from "@/components/site/primitives"

export function NotFoundPage() {
  return (
    <EmptyCollection
      title="This route is not in the archive."
      body="Use the main navigation or command palette to move through the storefront package."
      actionLabel="Back home"
      actionTo="/"
    />
  )
}
