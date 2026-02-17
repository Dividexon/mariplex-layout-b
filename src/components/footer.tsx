export function Footer() {
  return (
    <footer className="border-t bg-[hsl(var(--background))]">
      <div className="container mx-auto px-4 py-6 md:py-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div>
            <h3 className="mb-3 text-sm font-semibold text-[hsl(var(--foreground))]">Produkt</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))]">
                  Vermietertools
                </a>
              </li>
              <li>
                <a href="#" className="text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))]">
                  Mietertools
                </a>
              </li>
              <li>
                <a href="#" className="text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))]">
                  Objektverwaltung
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-semibold text-[hsl(var(--foreground))]">Support</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))]">
                  Hilfe
                </a>
              </li>
              <li>
                <a href="#" className="text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))]">
                  Kontakt
                </a>
              </li>
              <li>
                <a href="#" className="text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))]">
                  FAQ
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-semibold text-[hsl(var(--foreground))]">Rechtliches</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))]">
                  Impressum
                </a>
              </li>
              <li>
                <a href="#" className="text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))]">
                  Datenschutz
                </a>
              </li>
              <li>
                <a href="#" className="text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))]">
                  AGB
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-semibold text-[hsl(var(--foreground))]">Unternehmen</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))]">
                  Über uns
                </a>
              </li>
              <li>
                <a href="#" className="text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))]">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))]">
                  Karriere
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t pt-6 md:flex-row">
          <div className="text-sm text-[hsl(var(--muted-foreground))]">
            © 2026 Mariplex. Alle Rechte vorbehalten.
          </div>
          <div className="text-2xl font-bold text-[hsl(var(--primary))]">Mariplex</div>
        </div>
      </div>
    </footer>
  )
}