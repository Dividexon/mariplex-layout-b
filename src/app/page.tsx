import { ArrowRight, Check, ShieldCheck, Sparkles } from "lucide-react"
import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

const tiers = [
  {
    name: "Free",
    price: "€0",
    subtitle: "Zum Ausprobieren",
    features: ["Alle Tools verfügbar", "PDF mit Wasserzeichen", "1 Objekt"],
    cta: "Kostenlos starten",
    variant: "outline" as const,
  },
  {
    name: "Pro",
    price: "€8.90",
    subtitle: "für aktive Vermieter",
    features: ["Alle Tools ohne Einschränkungen", "PDF ohne Wasserzeichen", "Bis zu 5 Objekte"],
    cta: "Pro wählen",
    variant: "default" as const,
    highlighted: true,
  },
  {
    name: "Business",
    price: "€18.90",
    subtitle: "für wachsende Portfolios",
    features: ["Alles aus Pro", "Bis zu 20 Objekte"],
    cta: "Business wählen",
    variant: "secondary" as const,
  },
  {
    name: "Profi",
    price: "€38.90",
    subtitle: "für Hausverwaltungen",
    features: ["Alles aus Business", "Bis zu 50 Objekte", "2 Teammitglieder"],
    cta: "Profi wählen",
    variant: "secondary" as const,
  },
  {
    name: "Expert",
    price: "€68.90",
    subtitle: "für große Portfolios",
    features: ["Alles aus Profi", "Bis zu 100 Objekte", "3 Teammitglieder"],
    cta: "Expert wählen",
    variant: "secondary" as const,
  },
  {
    name: "Premium",
    price: "€128.90",
    subtitle: "für professionelle Verwalter",
    features: ["Alles aus Expert", "Bis zu 200 Wohneinheiten", "5 Teammitglieder"],
    cta: "Premium wählen",
    variant: "secondary" as const,
  },
]

export default function Home() {
  return (
    <div className="bg-[hsl(var(--background))]">
      <section className="relative overflow-hidden border-b bg-gradient-to-b from-cyan-50 via-background to-background">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(8,145,178,0.12),transparent_45%)]" />
        <div className="container relative mx-auto px-4 py-20 md:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <Badge className="mx-auto mb-5 border-cyan-200 bg-cyan-100/70 text-cyan-700">
              <ShieldCheck className="mr-1 h-3.5 w-3.5" />
              Professionelle Immobilienverwaltung
            </Badge>
            <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-6xl">
              Mariplex hilft Vermietern, Immobilien professionell zu verwalten.
            </h1>
            <p className="mx-auto mb-8 max-w-2xl text-lg text-[hsl(var(--muted-foreground))] md:text-xl">
              Mietverträge, Nebenkostenabrechnungen, Objektverwaltung — alles an einem Ort.
            </p>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/register"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[hsl(var(--primary))] px-8 text-sm font-medium text-[hsl(var(--primary-foreground))] transition-opacity hover:opacity-90"
              >
                Kostenlos starten
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#pricing"
                className="inline-flex h-11 items-center justify-center rounded-md border border-[hsl(var(--border))] px-8 text-sm font-medium transition-colors hover:bg-[hsl(var(--accent))]"
              >
                Preise ansehen
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" className="container mx-auto px-4 py-16 md:py-20">
        <div className="mb-10 text-center">
          <p className="mb-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-cyan-600">
            <Sparkles className="h-4 w-4" />
            Preise
          </p>
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Wählen Sie den Plan, der zu Ihnen passt</h2>
          <p className="mx-auto mt-3 max-w-xl text-[hsl(var(--muted-foreground))]">
            Transparente monatliche Preise. Upgraden Sie, wenn Ihr Portfolio wächst.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tiers.map((tier) => (
            <Card
              key={tier.name}
              className={tier.highlighted ? "relative border-[hsl(var(--primary))] shadow-lg shadow-cyan-100" : ""}
            >
              <CardHeader>
                {tier.highlighted ? (
                  <Badge className="mb-3 w-fit border-transparent bg-cyan-500 text-white">Beliebt</Badge>
                ) : null}
                <CardTitle className="text-xl">{tier.name}</CardTitle>
                <CardDescription>{tier.subtitle}</CardDescription>
                <p className="pt-3 text-4xl font-bold tracking-tight">{tier.price}</p>
                <p className="text-sm text-[hsl(var(--muted-foreground))]">pro Monat</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-500" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant={tier.variant} size="lg">
                  {tier.cta}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      <section className="border-t bg-[hsl(var(--secondary))]/40">
        <div className="container mx-auto flex flex-col items-center gap-4 px-4 py-14 text-center md:py-16">
          <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">Professionelle Immobilienverwaltung leicht gemacht</h3>
          <p className="max-w-2xl text-[hsl(var(--muted-foreground))]">
            Schließen Sie sich Vermietern an, die Mariplex nutzen, um ihre Immobilien effizienter zu verwalten.
          </p>
          <Link
            href="/register"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[hsl(var(--primary))] px-8 text-sm font-medium text-[hsl(var(--primary-foreground))] transition-opacity hover:opacity-90"
          >
            Jetzt kostenlos starten
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}