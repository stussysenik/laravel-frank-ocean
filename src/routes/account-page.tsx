import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useLastOrder } from "@/hooks/use-storefront-data"
import { formatCurrency, formatDate } from "@/lib/format"
import { Link } from "react-router-dom"

export function AccountPage() {
  const { data: lastOrder } = useLastOrder()

  return (
    <section className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
      <div className="space-y-5">
        <p className="text-[0.7rem] uppercase tracking-[0.42em] text-ink-300">Account shell</p>
        <h1 className="font-display text-5xl text-white">Future customer self-service lives here.</h1>
        <p className="max-w-2xl text-lg leading-8 text-ink-200">
          The package includes an account route placeholder so real auth, order history, and saved preferences can layer in later without restructuring navigation.
        </p>
        <Button asChild className="bg-white text-night hover:bg-white/90">
          <Link to="/shop">Keep browsing</Link>
        </Button>
      </div>

      <div className="grid gap-4">
        <Card className="border-white/10 bg-white/5 text-white">
          <CardHeader>
            <CardTitle className="font-display text-3xl">Last order</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-ink-200">
            {lastOrder ? (
              <>
                <p>{lastOrder.id}</p>
                <p>{formatDate(lastOrder.createdAt)}</p>
                <p>{formatCurrency(lastOrder.total)}</p>
                <p>{lastOrder.status}</p>
              </>
            ) : (
              <p>No mock orders yet.</p>
            )}
          </CardContent>
        </Card>
        <Card className="border-white/10 bg-white/5 text-white">
          <CardHeader>
            <CardTitle className="font-display text-3xl">Saved preferences</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-ink-200">
            <p>Preferred format: Vinyl</p>
            <p>Drop notices: On</p>
            <p>Editorial dispatch: Weekly</p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
