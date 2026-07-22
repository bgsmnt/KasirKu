import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  icon: LucideIcon;
}

export default function StatCard({
  title,
  value,
  change,
  icon: Icon,
}: StatCardProps) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-sm text-zinc-400">{title}</span>

        <div className="rounded-lg bg-blue-600/20 p-2">
          <Icon size={18} className="text-blue-500" />
        </div>
      </div>

      <h2 className="mt-4 text-3xl font-bold text-white">
        {value}
      </h2>

      <p className="mt-2 text-sm text-emerald-400">
        {change} dari kemarin
      </p>
    </div>
  );
}