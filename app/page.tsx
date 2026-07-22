import Link from "next/link";

export default function LandingPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-paper px-6 text-center">
      <div className="mb-3 flex items-center gap-2">
        <span className="h-2.5 w-2.5 rounded-full bg-emerald shadow-[0_0_0_4px_theme(colors.emerald.tint)]" />
        <span className="text-xl font-extrabold tracking-tight text-ink">
          KasirKu
        </span>
      </div>
      <h1 className="max-w-lg text-3xl font-extrabold tracking-tight text-ink">
        Kelola toko kamu, secepat mencetak struk.
      </h1>
      <p className="mt-3 max-w-md text-sm text-muted">
        Penjualan, stok, dan laporan dalam satu dashboard yang ringan dan cepat.
      </p>
      <Link
        href="/dashboard"
        className="mt-7 rounded-lg bg-emerald px-6 py-3 text-sm font-bold text-white transition hover:bg-emerald-dark"
      >
        Buka Dashboard →
      </Link>
    </main>
  );
}
