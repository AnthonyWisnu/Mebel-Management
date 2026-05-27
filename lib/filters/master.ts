type MasterFilterRow = {
  is_active: boolean;
};

type MasterFilters = {
  q?: string | string[];
  status?: string | string[];
};

export function readMasterFilterValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export function filterMasterRows<Row extends MasterFilterRow>(
  rows: Row[],
  filters: MasterFilters,
  getSearchText: (row: Row) => string
) {
  const query = readMasterFilterValue(filters.q)?.trim().toLowerCase() ?? "";
  const status = readMasterFilterValue(filters.status) ?? "all";

  return rows.filter((row) => {
    const matchesQuery = query ? getSearchText(row).toLowerCase().includes(query) : true;
    const matchesStatus =
      status === "active" ? row.is_active : status === "inactive" ? !row.is_active : true;

    return matchesQuery && matchesStatus;
  });
}
