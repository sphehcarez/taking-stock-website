"use client"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { CartIcon } from "@/components/cart-icon"

interface NavigationProps {
  onCartClick?: () => void
}

export function Navigation({ onCartClick }: NavigationProps) {
  const pathname = usePathname()

  const isActive = (path: string) => {
    if (path === "/" && pathname === "/") return true
    if (path !== "/" && pathname.startsWith(path)) return true
    return false
  }

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/events", label: "Events" },
    { href: "/story", label: "Our Story" },
    { href: "/merchandise", label: "Catalogue" },
    { href: "/testimonials", label: "Stories" },
    { href: "/contact", label: "Contact" },
  ]

  return (
    <nav className="glass-strong fixed top-0 w-full z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <Image
            src="/images/taking-stock-logo.png"
            alt="Taking Stock Logo"
            width={40}
            height={40}
            className="rounded-full"
          />
          <span className="font-serif text-xl font-bold text-foreground">Taking Stock</span>
        </Link>

        <div className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`transition-colors ${
                isActive(item.href) ? "text-primary font-medium" : "text-foreground hover:text-primary"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        {onCartClick && <CartIcon onClick={onCartClick} />}
      </div>
    </nav>
  )
}
