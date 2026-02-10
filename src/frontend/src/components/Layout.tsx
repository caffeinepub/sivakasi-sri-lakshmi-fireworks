import { Outlet, Link, useRouterState } from '@tanstack/react-router';
import { Menu, ShoppingCart, X } from 'lucide-react';
import { SiWhatsapp, SiInstagram } from 'react-icons/si';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { useCart } from '../state/CartProvider';
import { useState } from 'react';

export default function Layout() {
  const location = useRouterState({ select: (s) => s.location });
  const { items } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const cartItemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/products', label: 'Products' },
    { path: '/about', label: 'About' },
    { path: '/support', label: 'Support' },
    { path: '/contact', label: 'Contact' },
    { path: '/safety', label: 'Safety' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-gradient-to-r from-festive-red via-festive-orange to-festive-gold shadow-md">
        <div className="container flex h-16 items-center justify-between px-4">
          <Link to="/" className="flex items-center space-x-2">
            <div className="text-2xl font-bold text-white drop-shadow-lg">
              Sri Lakshmi Fireworks
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center space-x-6 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-white ${
                  isActive(link.path)
                    ? 'text-white underline decoration-2 underline-offset-4'
                    : 'text-white/90'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link to="/cart">
              <Button variant="secondary" size="sm" className="relative">
                <ShoppingCart className="h-4 w-4" />
                {cartItemCount > 0 && (
                  <Badge className="absolute -right-2 -top-2 h-5 w-5 rounded-full p-0 text-xs bg-festive-red text-white">
                    {cartItemCount}
                  </Badge>
                )}
              </Button>
            </Link>
          </nav>

          {/* Mobile Navigation */}
          <div className="flex items-center space-x-2 md:hidden">
            <Link to="/cart">
              <Button variant="secondary" size="sm" className="relative">
                <ShoppingCart className="h-4 w-4" />
                {cartItemCount > 0 && (
                  <Badge className="absolute -right-2 -top-2 h-5 w-5 rounded-full p-0 text-xs bg-festive-red text-white">
                    {cartItemCount}
                  </Badge>
                )}
              </Button>
            </Link>
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="secondary" size="sm">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-64">
                <div className="flex flex-col space-y-4 mt-8">
                  {navLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`text-lg font-medium transition-colors ${
                        isActive(link.path)
                          ? 'text-festive-red font-bold'
                          : 'text-foreground hover:text-festive-red'
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t bg-gradient-to-r from-festive-red/10 via-festive-orange/10 to-festive-gold/10">
        <div className="container px-4 py-8">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <h3 className="mb-4 text-lg font-bold text-festive-red">
                Sivakasi Sri Lakshmi Fireworks
              </h3>
              <p className="text-sm text-muted-foreground">
                Premium Quality Crackers at Best Prices. 100% Sivakasi made, safe & eco-friendly products.
              </p>
            </div>
            <div>
              <h3 className="mb-4 text-lg font-bold text-festive-red">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link to="/products" className="text-muted-foreground hover:text-festive-red transition-colors">
                    Shop Products
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="text-muted-foreground hover:text-festive-red transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/support" className="text-muted-foreground hover:text-festive-red transition-colors">
                    Customer Support
                  </Link>
                </li>
                <li>
                  <Link to="/safety" className="text-muted-foreground hover:text-festive-red transition-colors">
                    Safety Guidelines
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4 text-lg font-bold text-festive-red">Connect With Us</h3>
              <div className="flex space-x-4">
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-festive-red transition-colors"
                >
                  <SiWhatsapp className="h-6 w-6" />
                </a>
                <a
                  href="https://instagram.com/srilakshmifireworks"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-festive-red transition-colors"
                >
                  <SiInstagram className="h-6 w-6" />
                </a>
              </div>
            </div>
          </div>
          <div className="mt-8 border-t pt-6 text-center text-sm text-muted-foreground">
            <p>
              © {new Date().getFullYear()} Sivakasi Sri Lakshmi Fireworks. All rights reserved.
            </p>
            <p className="mt-2">
              Built with ❤️ using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                  window.location.hostname
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-festive-red hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
