import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type StatusBadgeProps = {
  status: string;
};

const styles: Record<string, string> = {
  Aktif: "bg-[--success-bg] text-[--success]",
  Batal: "bg-[--danger-bg] text-[--danger]",
  "Belum Bayar": "bg-[--danger-bg] text-[--danger]",
  Cicilan: "bg-[--info-bg] text-[--info]",
  "Diambil/Dikirim": "bg-[--surface-muted] text-[--text-secondary]",
  Dibayar: "bg-[--success-bg] text-[--success]",
  Diproses: "bg-[--info-bg] text-[--info]",
  DP: "bg-[--warning-bg] text-[--warning]",
  Draft: "bg-[--surface-muted] text-[--text-secondary]",
  Hadir: "bg-[--success-bg] text-[--success]",
  Izin: "bg-[--warning-bg] text-[--warning]",
  "Lebih Bayar": "bg-[--accent]/15 text-[--accent]",
  Lunas: "bg-[--success-bg] text-[--success]",
  Nonaktif: "bg-[--surface-muted] text-[--text-secondary]",
  Selesai: "bg-[--success-bg] text-[--success]",
  "Tidak Hadir": "bg-[--danger-bg] text-[--danger]",
};

export function statusBadgeClassName(status: string) {
  return cn("rounded-full px-2.5 py-0.5 text-xs font-semibold", styles[status]);
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <Badge className={statusBadgeClassName(status)}>
      {status}
    </Badge>
  );
}
