import { NextResponse } from "next/server";

import { createExcelBuffer } from "@/lib/export/excel";
import { resolveReportFilter } from "@/lib/reports/filter";
import {
  cashFlowReportColumns,
  payrollReportColumns,
  purchaseReportColumns,
  receivableReportColumns,
  salesReportColumns,
} from "@/lib/export/report-columns";
import { can } from "@/lib/permissions/permissions";
import { requireProfile } from "@/lib/supabase/auth";
import { getCashFlowReportRows, getPayrollReportRows } from "@/server/queries/reports-finance";
import { getPurchaseReportRows, getReceivableReportRows } from "@/server/queries/reports-ops";
import { getSalesReportRows } from "@/server/queries/reports-sales";

type ExportRouteProps = {
  params: Promise<{ type: string }>;
};

export async function GET(request: Request, { params }: ExportRouteProps) {
  const profile = await requireProfile();

  if (!can(profile.role, "export_financial_reports")) {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  }

  const { type } = await params;
  const filter = resolveReportFilter(new URL(request.url).searchParams);
  const report = await buildReport(type, filter);

  if (!report) {
    return NextResponse.json({ message: "Report not found" }, { status: 404 });
  }

  return new NextResponse(new Uint8Array(report.buffer), {
    headers: {
      "Content-Disposition": `attachment; filename="${report.filename}"`,
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    },
  });
}

async function buildReport(type: string, filter: ReturnType<typeof resolveReportFilter>) {
  if (type === "sales") {
    return {
      buffer: createExcelBuffer("Laporan Penjualan", filter.label, salesReportColumns, await getSalesReportRows(filter)),
      filename: "laporan-penjualan.xlsx",
    };
  }
  if (type === "purchases") {
    return {
      buffer: createExcelBuffer("Laporan Pembelian", filter.label, purchaseReportColumns, await getPurchaseReportRows(filter)),
      filename: "laporan-pembelian.xlsx",
    };
  }
  if (type === "payroll") {
    return {
      buffer: createExcelBuffer("Laporan Gaji Mingguan", filter.label, payrollReportColumns, await getPayrollReportRows(filter)),
      filename: "laporan-gaji-mingguan.xlsx",
    };
  }
  if (type === "receivables") {
    return {
      buffer: createExcelBuffer("Laporan Piutang", filter.label, receivableReportColumns, await getReceivableReportRows(filter)),
      filename: "laporan-piutang.xlsx",
    };
  }
  if (type === "cash-flow") {
    return {
      buffer: createExcelBuffer("Laporan Arus Kas", filter.label, cashFlowReportColumns, await getCashFlowReportRows(filter)),
      filename: "laporan-arus-kas.xlsx",
    };
  }

  return null;
}
