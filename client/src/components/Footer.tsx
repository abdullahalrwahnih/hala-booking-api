import { Link } from "wouter";
import { useLanguage } from "@/lib/i18n";
import { SiWhatsapp, SiInstagram, SiFacebook } from "react-icons/si";
import { MapPin } from "lucide-react";
import logoImage from "@assets/generated_images/hala_chalet_resort_logo.png";

const GOOGLE_MAPS_LINK = "https://maps.app.goo.gl/oWMGp1h76as1g8JaA?g_st=ic";

export function Footer() {
  const { t, language } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logoImage} alt="Hala Chalet" className="h-12 w-12 object-contain" />
              <h3 className="font-serif text-xl font-semibold">
                {language === "ar" ? "هلا شاليه" : "Hala Chalet"}
              </h3>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {t.footer.description}
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{t.footer.quickLinks}</h4>
            <nav className="flex flex-col gap-2">
              <Link href="/" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
                {t.nav.home}
              </Link>
              <Link href="/gallery" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
                {t.nav.gallery}
              </Link>
              <Link href="/booking" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
                {t.nav.booking}
              </Link>
              <Link href="/contact" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
                {t.nav.contact}
              </Link>
              <Link href="/terms" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
                {t.nav.terms}
              </Link>
              <Link href="/privacy" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
                {t.nav.privacy}
              </Link>
              <Link href="/admin/login" className="text-muted-foreground hover:text-foreground text-sm transition-colors" data-testid="link-admin-footer">
                {language === "ar" ? "لوحة التحكم" : "Admin"}
              </Link>
            </nav>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{t.footer.followUs}</h4>
            <div className="flex flex-wrap gap-4">
              <a
                href="https://wa.me/1234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-10 h-10 rounded-full bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="WhatsApp"
                data-testid="link-whatsapp-footer"
              >
                <SiWhatsapp className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-10 h-10 rounded-full bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="Instagram"
                data-testid="link-instagram-footer"
              >
                <SiInstagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-10 h-10 rounded-full bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="Facebook"
                data-testid="link-facebook-footer"
              >
                <SiFacebook className="w-5 h-5" />
              </a>
              <a
                href={GOOGLE_MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-10 h-10 rounded-full bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="Location"
                data-testid="link-location-footer"
              >
                <MapPin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>© {currentYear} {language === "ar" ? "هلا شاليه" : "Hala Chalet"}. {t.footer.rights}.</p>
        </div>
      </div>
    </footer>
  );
}
