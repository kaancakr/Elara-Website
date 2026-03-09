import Image from "next/image";
import { BackgroundDecor } from "../components/background-decor";
import { SiteHeader } from "../components/site-header";
import { products } from "../data/products";

const categoryOrder = ["Günlük", "Premium", "Seremoni"] as const;

export default function KoleksiyonPage() {
  return (
    <main className="mesh-bg page-shell min-h-screen px-5 py-7 sm:px-8 lg:px-14 lg:py-10">
      <BackgroundDecor />
      <div className="page-content mx-auto max-w-6xl">
        <SiteHeader />

        <section className="py-12">
          <p className="text-xs tracking-[0.24em] text-[#7d6e63]">ELARA KOLEKSİYON</p>
          <h1 className="mt-2 text-5xl sm:text-6xl">Kategorilere Göre Modeller</h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#655950] sm:text-base">
            Ürünler kullanım stiline göre ayrıldı. Her modelin görseli ve temel
            detayları aşağıda listelenir.
          </p>
        </section>

        <section className="space-y-10 pb-8">
          {categoryOrder.map((category) => {
            const categoryProducts = products.filter((product) => product.category === category);

            return (
              <div key={category}>
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-4xl">{category}</h2>
                  <span className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-xs tracking-[0.16em]">
                    {categoryProducts.length} ÜRÜN
                  </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {categoryProducts.map((product, index) => (
                    <article
                      key={product.name}
                      className="card-rise rounded-[2rem] border border-[var(--line)] bg-[var(--surface)] p-5"
                      style={{ animationDelay: `${index * 80}ms` }}
                    >
                      <div className="relative h-48 overflow-hidden rounded-2xl">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="(max-width: 1024px) 50vw, 33vw"
                          className="object-cover"
                        />
                      </div>
                      <h3 className="mt-4 text-3xl">{product.name}</h3>
                      <p className="mt-2 text-sm text-[#655a52]">{product.detail}</p>
                      <div className="mt-4 flex items-center justify-between">
                        <p className="font-mono text-base">{product.price}</p>
                        <button className="rounded-full border border-[var(--line)] px-4 py-2 text-xs font-semibold hover:bg-[#f8ecdf]">
                          Sepete Ekle
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </section>
      </div>
    </main>
  );
}
