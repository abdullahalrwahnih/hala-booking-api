import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useLanguage } from "@/lib/i18n";
import { useTheme } from "@/components/ThemeProvider";
import { Button } from "@/components/ui/button";
import { 
  Sheet, 
  SheetContent, 
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Menu, Globe, Sun, Moon, X } from "lucide-react";
import logoImage from "@assets/generated_images/hala_chalet_resort_logo.png";

export function Header() {
  const { language, setLanguage, t, dir } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: t.nav.home },
    { href: "/gallery", label: t.nav.gallery },
    { href: "/booking", label: t.nav.booking },
    { href: "/feedback", label: t.nav.feedback },
    { href: "/contact", label: t.nav.contact },
  ];

  const isActive = (href: string) => {
    if (href === "/") return location === "/";
    return location.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2">
            <img src={logoImage} alt="Hala Chalet" className="h-10 w-10 object-contain" />
            <span className="font-serif text-xl font-semibold tracking-tight">
              {language === "ar" ? "هلا شاليه" : "Hala Chalet"}
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <Button
                  variant="ghost"
                  size="sm"
                  className={`${isActive(link.href) ? "bg-muted" : ""}`}
                  data-testid={`nav-${link.href.replace("/", "") || "home"}`}
                >
                  {link.label}
                </Button>
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" data-testid="button-language">
                  <Globe className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align={dir === "rtl" ? "start" : "end"}>
                <DropdownMenuItem 
                  onClick={() => setLanguage("en")}
                  className={language === "en" ? "bg-muted" : ""}
                  data-testid="button-lang-en"
                >
                  English
                </DropdownMenuItem>
                <DropdownMenuItem 
                  onClick={() => setLanguage("ar")}
                  className={language === "ar" ? "bg-muted" : ""}
                  data-testid="button-lang-ar"
                >
                  العربية
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button 
              variant="ghost" 
              size="icon" 
              onClick={toggleTheme}
              data-testid="button-theme-toggle"
            >
              {theme === "light" ? (
                <Moon className="h-4 w-4" />
              ) : (
                <Sun className="h-4 w-4" />
              )}
            </Button>

            <Link href="/booking" className="hidden sm:block">
              <Button data-testid="button-book-now-header">
                {t.nav.booking}
              </Button>
            </Link>

            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon" data-testid="button-mobile-menu">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side={dir === "rtl" ? "right" : "left"} className="w-80">
                <SheetHeader>
                  <SheetTitle className="font-serif flex items-center gap-2">
                    <img src={logoImage} alt="Hala Chalet" className="h-8 w-8 object-contain" />
                    {language === "ar" ? "هلا شاليه" : "Hala Chalet"}
                  </SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col gap-2 mt-8">
                  {navLinks.map((link) => (
                    <Link key={link.href} href={link.href}>
                      <Button
                        variant="ghost"
                        className={`w-full justify-start text-lg ${isActive(link.href) ? "bg-muted" : ""}`}
                        onClick={() => setMobileMenuOpen(false)}
                        data-testid={`mobile-nav-${link.href.replace("/", "") || "home"}`}
                      >
                        {link.label}
                      </Button>
                    </Link>
                  ))}
                  <Link href="/terms">
                    <Button
                      variant="ghost"
                      className="w-full justify-start text-lg"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {t.nav.terms}
                    </Button>
                  </Link>
                  <Link href="/privacy">
                    <Button
                      variant="ghost"
                      className="w-full justify-start text-lg"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {t.nav.privacy}
                    </Button>
                  </Link>
                  <div className="pt-4">
                    <Link href="/booking">
                      <Button 
                        className="w-full"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {t.nav.booking}
                      </Button>
                    </Link>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
