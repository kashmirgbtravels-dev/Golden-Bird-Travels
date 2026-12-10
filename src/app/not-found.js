import SimpleHeader from "@/components/SimpleHeader";
import Footer from "@/components/Footer";

export const metadata = { title: "Page Not Found", robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <SimpleHeader />
      <main id="main" className="container-x flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-3 text-3xl font-bold sm:text-4xl">This page could not be found</h1>
        <p className="mt-3 text-ink-soft">Explore our Kashmir tour packages instead.</p>
        <a href="/#packages" className="btn-primary mt-8" data-cta>View Kashmir Packages</a>
      </main>
      <Footer />
    </>
  );
}
