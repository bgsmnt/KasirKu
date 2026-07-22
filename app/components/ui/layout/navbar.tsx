import { Search, Bell } from "lucide-react";

export function Navbar() {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-border bg-white px-6">
      <div className="flex items-center gap-2 text-[19px] font-extrabold tracking-tight text-ink">
        <span className="h-2.5 w-2.5 rounded-full bg-emerald shadow-[0_0_0_4px_theme(colors.emerald.tint)]" />
        KasirKu
      </div>

      <div className="flex items-center gap-4">
        <div className="flex w-[280px] items-center gap-2 rounded-[10px] border border-dashed border-border bg-paper px-3.5 py-2 text-muted">
          <Search size={14} />
          <input
            type="text"
            placeholder="Cari produk, transaksi..."
            className="w-full bg-transparent text-[13px] text-ink outline-none placeholder:text-muted"
          />
        </div>

        <button
          type="button"
          aria-label="Notifikasi"
          className="relative flex h-[38px] w-[38px] items-center justify-center rounded-[10px] border border-border bg-white text-ink transition hover:bg-paper"
        >
          <Bell size={17} />
          <span className="absolute right-[7px] top-[6px] h-[7px] w-[7px] rounded-full border-[1.5px] border-white bg-redsoft" />
        </button>

        <button
          type="button"
          className="flex items-center gap-2.5 rounded-[10px] border border-border py-1.5 pl-1.5 pr-3"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-[8px] bg-linear-to-br from-emerald to-ink-3 text-xs font-bold text-white">
            B
          </span>
          <span className="text-[13px] font-semibold text-ink">Admin</span>
        </button>
      </div>
    </header>
  );
}