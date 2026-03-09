import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="card-rise flex items-center justify-between rounded-full border border-[var(--line)] bg-[var(--surface)]/85 px-5 py-3 backdrop-blur">
      <Link href="/" className="text-2xl tracking-wide">
        ELARA
      </Link>
      <nav className="hidden gap-6 text-sm sm:flex">
        <Link href="/koleksiyon" className="transition-colors hover:text-[var(--brand)]">
          Koleksiyon
        </Link>
        <Link href="/hikayemiz" className="transition-colors hover:text-[var(--brand)]">
          Hikayemiz
        </Link>
        <Link href="/iletisim" className="transition-colors hover:text-[var(--brand)]">
          İletişim
        </Link>
      </nav>
    </header>
  );
}
