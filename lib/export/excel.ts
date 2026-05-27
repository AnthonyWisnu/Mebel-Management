import * as XLSX from "@e965/xlsx";

export type ExcelColumn = {
  header: string;
  key: string;
  width?: number;
};

export type ExcelRow = Record<string, string | number | null>;

export function createExcelBuffer(
  title: string,
  subtitle: string,
  columns: ExcelColumn[],
  rows: ExcelRow[]
) {
  const workbook = XLSX.utils.book_new();
  const headers = columns.map((column) => column.header);
  const body = rows.map((row) => columns.map((column) => row[column.key] ?? ""));
  const worksheet = XLSX.utils.aoa_to_sheet([
    [title],
    [subtitle],
    [],
    headers,
    ...body,
    createTotalRow(columns, rows),
  ]);

  worksheet["!cols"] = columns.map((column) => ({ wch: column.width ?? 18 }));
  worksheet["!freeze"] = { xSplit: 0, ySplit: 4 };
  worksheet["!autofilter"] = { ref: `A4:${XLSX.utils.encode_col(columns.length - 1)}4` };
  XLSX.utils.book_append_sheet(workbook, worksheet, "Data");
  XLSX.utils.book_append_sheet(workbook, createInfoSheet(title, subtitle), "Info");

  return XLSX.write(workbook, { bookType: "xlsx", type: "buffer" }) as Buffer;
}

function createTotalRow(columns: ExcelColumn[], rows: ExcelRow[]) {
  return columns.map((column, index) => {
    const values = rows.map((row) => row[column.key]).filter((value) => typeof value === "number");

    if (index === 0) return "Total";
    if (values.length === 0) return "";

    return values.reduce((sum, value) => sum + value, 0);
  });
}

function createInfoSheet(title: string, subtitle: string) {
  return XLSX.utils.aoa_to_sheet([
    ["Nama Laporan", title],
    ["Periode", subtitle],
    ["Dibuat Pada", new Date().toLocaleString("id-ID")],
    ["Catatan", "Nominal uang disimpan sebagai angka."],
  ]);
}
