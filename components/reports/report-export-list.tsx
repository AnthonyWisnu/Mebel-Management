import { ReportFilterCard } from "./report-filter-card";

const reports = [
  { href: "/reports/export/sales", label: "Laporan Penjualan" },
  { href: "/reports/export/purchases", label: "Laporan Pembelian" },
  { href: "/reports/export/payroll", label: "Laporan Gaji Mingguan" },
  { href: "/reports/export/receivables", label: "Laporan Piutang" },
  { href: "/reports/export/cash-flow", label: "Laporan Arus Kas" },
];

export function ReportExportList() {
  const now = new Date();
  const defaultYear = now.getFullYear();
  const years = Array.from({ length: 6 }, (_, index) => defaultYear - 4 + index);

  return (
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
      {reports.map((report) => (
        <ReportFilterCard
          defaultMonth={now.getMonth() + 1}
          defaultYear={defaultYear}
          href={report.href}
          key={report.href}
          label={report.label}
          years={years}
        />
      ))}
    </div>
  );
}
