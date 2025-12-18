import { useLanguage } from "@/lib/i18n";
import { SiWhatsapp } from "react-icons/si";

export function FloatingSocialButtons() {
  const { dir } = useLanguage();

  return (
    <div className={`fixed bottom-6 ${dir === "rtl" ? "left-6" : "right-6"} z-40`}>
      <a
        href="https://wa.me/1234567890"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-14 h-14 rounded-full bg-green-500 text-white shadow-lg hover:bg-green-600 hover:scale-105 transition-all duration-200"
        aria-label="Chat on WhatsApp"
        data-testid="button-whatsapp-floating"
      >
        <SiWhatsapp className="w-7 h-7" />
      </a>
    </div>
  );
}
