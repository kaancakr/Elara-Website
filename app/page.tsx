import Image from "next/image";
import Link from "next/link";
import { BackgroundDecor } from "./components/background-decor";
import { SiteHeader } from "./components/site-header";
import { products } from "./data/products";

export default function Home() {
  const featuredProducts = products.filter((product) => product.featured);
  const heroProduct = featuredProducts[0];

  return (
    <main className="mesh-bg page-shell min-h-screen px-5 py-7 sm:px-8 lg:px-14 lg:py-10">
      <BackgroundDecor />
      <div className="page-content mx-auto max-w-6xl">
        <SiteHeader />

        <section className="grid gap-8 py-12 md:grid-cols-[1.2fr_1fr] md:items-center lg:py-16">
          <div className="card-rise space-y-6">
            <p className="inline-block rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-xs font-semibold tracking-[0.24em]">
              EL YAPIMI TOKA KOLEKSİYONU
            </p>
            <h1 className="text-5xl leading-[0.92] sm:text-6xl lg:text-7xl">
              Saçlarınıza zarif bir imza.
            </h1>
            <p className="max-w-xl text-base leading-7 text-[#5e554e] sm:text-lg">
              Elara, her parçası tek tek elde hazırlanan tokaları ile günlük stile
              sanat dokunuşu katar.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/koleksiyon"
                className="rounded-full bg-[var(--brand)] px-6 py-3 text-sm font-semibold text-[#fff8f3] transition-transform hover:-translate-y-0.5"
              >
                Koleksiyonu İncele
              </Link>
              <Link
                href="/iletisim"
                className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-6 py-3 text-sm font-semibold hover:bg-[#f8ecdf]"
              >
                Toplu Sipariş Al
              </Link>
            </div>
          </div>

          <div className="card-rise relative overflow-hidden rounded-[2.5rem] border border-[var(--line)] bg-[var(--surface)] p-4">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[var(--brand-soft)]/70 blur-md" />
            <div className="absolute -bottom-12 -left-8 h-44 w-44 rounded-full bg-[#f4c8b5]/80 blur-md" />
            <div className="relative h-full rounded-[2rem] border border-[#ecd6c8] bg-gradient-to-b from-[#fffaf5] to-[#f9efe4] p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-[#7e6f64]">
                Nisan 2026 Seçkisi
              </p>
              <p className="mt-3 max-w-xs text-3xl leading-tight">
                Saten, keten ve kadifenin bir arada olduğu özel seri.
              </p>
              <div className="mt-8 flex flex-wrap gap-2 text-xs">
                <span className="rounded-full border border-[#ecd6c8] bg-[#fff] px-3 py-2">
                  Günlük
                </span>
                <span className="rounded-full border border-[#ecd6c8] bg-[#fff] px-3 py-2">
                  Premium
                </span>
                <span className="rounded-full border border-[#ecd6c8] bg-[#fff] px-3 py-2">
                  Seremoni
                </span>
              </div>
              {heroProduct && (
                <div className="mt-5 overflow-hidden rounded-2xl border border-[#ecd6c8] bg-white">
                  <div className="relative h-28 sm:h-32">
                    <Image
                      src={heroProduct.image}
                      alt={heroProduct.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 360px"
                      className="object-cover"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="py-6">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs tracking-[0.22em] text-[#7d6e63]">ÖNE ÇIKANLAR</p>
              <h2 className="mt-2 text-4xl sm:text-5xl">Elara&#39;nın Seçtikleri</h2>
            </div>
            <Link href="/koleksiyon" className="text-sm font-semibold underline underline-offset-4">
              Tümünü Gör
            </Link>
          </div>

          <div className="marquee rounded-[2rem] border border-[var(--line)] bg-[var(--surface)] px-3 py-4 sm:px-4">
            <div className="marquee-track">
              {[0, 1].map((group) => (
                <div key={group} className="marquee-group">
                  {featuredProducts.map((product) => (
                    <article
                      key={`${product.name}-${group}`}
                      className="w-[280px] shrink-0 rounded-3xl border border-[var(--line)] bg-white p-3"
                    >
                      <div className="relative h-44 overflow-hidden rounded-2xl sm:h-48">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="280px"
                          className="object-cover"
                        />
                      </div>
                      <p className="mt-3 text-xs tracking-[0.16em] text-[#7e6f64]">
                        {product.category}
                      </p>
                      <h3 className="mt-1 text-2xl">{product.name}</h3>
                      <p className="mt-1 text-xs text-[#655a52]">{product.detail}</p>
                    </article>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-6 py-6 md:grid-cols-3">
          <Link
            href="/koleksiyon"
            className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 transition-colors hover:bg-[#f8ecdf]"
          >
            <p className="text-xs tracking-[0.2em] text-[#7d6e63]">SAYFA 01</p>
            <h2 className="mt-3 text-3xl">Koleksiyon</h2>
            <p className="mt-3 text-sm leading-6 text-[#625850]">
              Kategorilere ayrılmış modeller ve ürün fotoğrafları.
            </p>
          </Link>
          <Link
            href="/hikayemiz"
            className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 transition-colors hover:bg-[#f8ecdf]"
          >
            <p className="text-xs tracking-[0.2em] text-[#7d6e63]">SAYFA 02</p>
            <h2 className="mt-3 text-3xl">Hikayemiz</h2>
            <p className="mt-3 text-sm leading-6 text-[#625850]">
              Tasarım süreci, malzeme seçimi ve Elara yolculuğu.
            </p>
          </Link>
          <Link
            href="/iletisim"
            className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 transition-colors hover:bg-[#f8ecdf]"
          >
            <p className="text-xs tracking-[0.2em] text-[#7d6e63]">SAYFA 03</p>
            <h2 className="mt-3 text-3xl">İletişim</h2>
            <p className="mt-3 text-sm leading-6 text-[#625850]">
              Butik iş birlikleri, toplu sipariş ve mesaj formu.
            </p>
          </Link>
        </section>

        <footer className="mt-8 rounded-[2rem] border border-[var(--line)] bg-[var(--surface)] px-5 py-6 sm:px-7">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-2xl tracking-wide">ELARA</p>
              <p className="mt-1 text-sm text-[#6a5e56]">
                El yapımı toka koleksiyonu, 2026.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 text-sm">
              <Link href="/koleksiyon" className="hover:text-[var(--brand)]">
                Koleksiyon
              </Link>
              <Link href="/hikayemiz" className="hover:text-[var(--brand)]">
                Hikayemiz
              </Link>
              <Link href="/iletisim" className="hover:text-[var(--brand)]">
                İletişim
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
