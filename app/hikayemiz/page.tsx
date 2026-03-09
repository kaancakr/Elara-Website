import Image from "next/image";
import { BackgroundDecor } from "../components/background-decor";
import { SiteHeader } from "../components/site-header";
import { products } from "../data/products";

export default function HikayemizPage() {
  const showcase = products.slice(0, 3);

  return (
    <main className="mesh-bg page-shell min-h-screen px-5 py-7 sm:px-8 lg:px-14 lg:py-10">
      <BackgroundDecor />
      <div className="page-content mx-auto max-w-6xl">
        <SiteHeader />

        <section className="py-12">
          <p className="text-xs tracking-[0.24em] text-[#7d6e63]">ELARA HİKAYESİ</p>
          <h1 className="mt-2 text-5xl sm:text-6xl">Markamızın Yolculuğu</h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#655950] sm:text-base">
            Elara, atölyede üretilen ilk fiyonk toka ile başladı. Bugün, modern ve
            zamansız tasarımları birleştiren butik bir aksesuar markası.
          </p>
        </section>

        <section className="grid gap-6 pb-8 md:grid-cols-3">
          <article className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6">
            <p className="text-xs tracking-[0.2em] text-[#7d6e63]">01</p>
            <h2 className="mt-3 text-3xl">Tasarım</h2>
            <p className="mt-3 text-sm leading-6 text-[#625850]">
              Her sezon renk paleti oluşturulur. Modeller bu palete göre elde çizilir.
            </p>
          </article>
          <article className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6">
            <p className="text-xs tracking-[0.2em] text-[#7d6e63]">02</p>
            <h2 className="mt-3 text-3xl">El İşçiliği</h2>
            <p className="mt-3 text-sm leading-6 text-[#625850]">
              Kumaşa zarar vermeyen biçim teknikleri ile ürünler tek tek hazırlanır.
            </p>
          </article>
          <article className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6">
            <p className="text-xs tracking-[0.2em] text-[#7d6e63]">03</p>
            <h2 className="mt-3 text-3xl">Kalite Kontrol</h2>
            <p className="mt-3 text-sm leading-6 text-[#625850]">
              Her sipariş paketlenmeden önce dayanıklılık ve dikiş kontrolünden geçer.
            </p>
          </article>
        </section>

        <section className="mb-6 rounded-[2.5rem] border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-9">
          <h2 className="text-4xl sm:text-5xl">Atölyeden Görseller</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {showcase.map((product) => (
              <article key={product.name} className="rounded-2xl border border-[var(--line)] bg-white p-3">
                <div className="relative h-36 overflow-hidden rounded-xl">
                  <Image src={product.image} alt={product.name} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover" />
                </div>
                <p className="mt-3 text-sm font-semibold">{product.name}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
