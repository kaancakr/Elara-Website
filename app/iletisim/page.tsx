import Image from "next/image";
import { BackgroundDecor } from "../components/background-decor";
import { SiteHeader } from "../components/site-header";
import { products } from "../data/products";

export default function IletisimPage() {
  const contactShowcase = products.slice(3, 6);

  return (
    <main className="mesh-bg page-shell min-h-screen px-5 py-7 sm:px-8 lg:px-14 lg:py-10">
      <BackgroundDecor />
      <div className="page-content mx-auto max-w-6xl">
        <SiteHeader />

        <section className="py-12">
          <p className="text-xs tracking-[0.24em] text-[#7d6e63]">İLETİŞİM</p>
          <h1 className="mt-2 text-5xl sm:text-6xl">Bizimle İletişime Geçin</h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#655950] sm:text-base">
            Butik satış, etkinlik setleri ve toplu siparişler için ekibimize yazın.
            24 saat içinde geri dönüş sağlıyoruz.
          </p>
        </section>

        <section className="grid gap-6 pb-10 md:grid-cols-[1fr_1.2fr]">
          <article className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6">
            <h2 className="text-3xl">İletişim Bilgileri</h2>
            <div className="mt-6 space-y-4 text-sm">
              <p>
                E-posta:
                <br />
                <a href="mailto:hello@elara.com" className="font-semibold text-[var(--brand)]">
                  hello@elara.com
                </a>
              </p>
              <p>
                Telefon:
                <br />
                <a href="tel:+905555555555" className="font-semibold text-[var(--brand)]">
                  +90 555 555 55 55
                </a>
              </p>
              <p>
                Instagram:
                <br />
                <a href="#" className="font-semibold text-[var(--brand)]">
                  @elara.accessories
                </a>
              </p>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-2">
              {contactShowcase.map((product) => (
                <div key={product.name} className="relative h-20 overflow-hidden rounded-xl border border-[var(--line)]">
                  <Image src={product.image} alt={product.name} fill sizes="120px" className="object-cover" />
                </div>
              ))}
            </div>
          </article>

          <form className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6">
            <h2 className="text-3xl">Mesaj Formu</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="text-sm">
                Ad Soyad
                <input
                  type="text"
                  className="mt-2 w-full rounded-xl border border-[var(--line)] bg-white px-3 py-2 outline-none focus:border-[var(--brand)]"
                />
              </label>
              <label className="text-sm">
                E-posta
                <input
                  type="email"
                  className="mt-2 w-full rounded-xl border border-[var(--line)] bg-white px-3 py-2 outline-none focus:border-[var(--brand)]"
                />
              </label>
              <label className="text-sm sm:col-span-2">
                Konu
                <input
                  type="text"
                  className="mt-2 w-full rounded-xl border border-[var(--line)] bg-white px-3 py-2 outline-none focus:border-[var(--brand)]"
                />
              </label>
              <label className="text-sm sm:col-span-2">
                Mesajınız
                <textarea
                  rows={5}
                  className="mt-2 w-full rounded-xl border border-[var(--line)] bg-white px-3 py-2 outline-none focus:border-[var(--brand)]"
                />
              </label>
            </div>
            <button
              type="button"
              className="mt-6 rounded-full bg-[var(--brand)] px-6 py-3 text-sm font-semibold text-[#fff8f3]"
            >
              Mesaj Gönder
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
