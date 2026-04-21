import Link from "next/link"

const quickLinks = [
  { href: "/detection", label: "Detection" },
  { href: "/awareness", label: "Awareness" },
  { href: "/about", label: "About" },
  { href: "/team", label: "Team" },
  { href: "/contact", label: "Contact" },
  { href: "/disclaimer", label: "Disclaimer" },
]

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-background">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-col lg:flex-row justify-between gap-8">
          <div className="max-w-md">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-7 w-7 rounded-md bg-gold/10 border border-gold/20 flex items-center justify-center">
                <span className="text-gold font-serif font-bold text-xs">H</span>
              </div>
              <span className="text-foreground font-serif text-base font-semibold tracking-tight">
                HistAI
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Advancing early disease detection through AI-powered histopathology analysis.
              Our mission is to make intelligent diagnostics accessible and reliable.
            </p>
          </div>

          <div>
            <h4 className="text-foreground text-sm font-medium mb-4">Quick Links</h4>
            <nav className="flex flex-col gap-2">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-muted-foreground text-sm hover:text-gold transition-colors duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="max-w-xs">
            <h4 className="text-foreground text-sm font-medium mb-4">Disclaimer</h4>
            <p className="text-muted-foreground text-xs leading-relaxed">
              HistAI is intended for research and educational purposes only. It does not
              replace professional medical diagnosis, advice, or treatment. Always consult
              qualified healthcare professionals.
            </p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border/30 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-xs">
            &copy; {new Date().getFullYear()} HistAI. All rights reserved.
          </p>
          <p className="text-muted-foreground/50 text-xs">
            Built with precision for intelligent diagnostics.
          </p>
        </div>
      </div>
    </footer>
  )
}
