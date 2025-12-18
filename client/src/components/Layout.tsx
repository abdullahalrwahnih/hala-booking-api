import { Header } from "./Header";
import { Footer } from "./Footer";
import { FloatingSocialButtons } from "./FloatingSocialButtons";

interface LayoutProps {
  children: React.ReactNode;
  hideFooter?: boolean;
}

export function Layout({ children, hideFooter = false }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {children}
      </main>
      {!hideFooter && <Footer />}
      <FloatingSocialButtons />
    </div>
  );
}
