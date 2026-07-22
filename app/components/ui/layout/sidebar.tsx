"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  Receipt,
  Users,
  BarChart3,
  UserCog,
  Settings,
} from "lucide-react";

const mainNav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/products", label: "Products", icon: Package },
  { href: "/dashboard/transactions", label: "Transactions", icon: Receipt },
  { href: "/dashboard/customers", label: "Customers", icon: Users },
  { href: "/dashboard/reports", label: "Reports", icon: BarChart3 },
  { href: "/dashboard/employees", label: "Employees", icon: UserCog },
];

const otherNav = [
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

function NavList({
  items,
  pathname,
}: {
  items: typeof mainNav;
  pathname: string;
}) {
  return (
    <>
      {items.map(({ href, label, icon: Icon }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className={[
              "flex items-center gap-3 rounded-[9px] px-3 py-2.5 text-[13.5px] font-medium transition-colors",
              active
                ? "bg-emerald-tint font-bold text-emerald-dark shadow-[inset_3px_0_0_theme(colors.emerald.DEFAULT)]"
                : "text-[#C9D3E6] hover:bg-ink-2",
            ].join(" ")}
          >
            <Icon size={17} strokeWidth={2} className="shrink-0" />
            <span>{label}</span>
          </Link>
        );
      })}
    </>
  );
}

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 flex h-screen w-[240px] shrink-0 flex-col gap-0.5 bg-ink px-3.5 py-5">
      <div className="px-3 pb-2 pt-3.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#6C7EA3]">
        Menu
      </div>
      <NavList items={mainNav} pathname={pathname} />

      <div className="px-3 pb-2 pt-3.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#6C7EA3]">
        Lainnya
      </div>
      <NavList items={otherNav} pathname={pathname} />

      <div className="mt-auto border-t border-dashed border-[#2C3F63] px-3 pt-3 text-[11px] leading-relaxed text-[#6C7EA3]">
        Struk digital tersimpan otomatis.
        <br />
        KasirKu v2.4
      </div>
    </aside>
  );
}