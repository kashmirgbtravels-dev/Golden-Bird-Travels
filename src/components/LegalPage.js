import SimpleHeader from "./SimpleHeader";
import Footer from "./Footer";
import Breadcrumbs from "./Breadcrumbs";

export default function LegalPage({ title, path, children }) {
  return (
    <>
      <SimpleHeader />
      <main id="main" className="bg-white">
        <div className="container-x max-w-3xl py-14 sm:py-20">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: title, path }]} />
          <h1 className="mt-6 text-3xl font-bold sm:text-4xl">{title}</h1>
          <div className="mt-8 space-y-5 leading-relaxed text-ink-soft [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-semibold [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_a]:font-semibold [&_a]:text-royal">
            {children}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
