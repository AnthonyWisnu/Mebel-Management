import Link from "next/link";

const items = [
  { href: "/master/products", label: "Produk" },
  { href: "/master/customers", label: "Pelanggan" },
  { href: "/master/suppliers", label: "Supplier" },
  { href: "/master/employees", label: "Karyawan" },
  { href: "/master/purchase-categories", label: "Kategori Pembelian" },
];

export function MasterNav() {
  return (
    <div className="mb-4 flex flex-wrap gap-2">
      {items.map((item) => (
        <Link
          className="rounded-lg border border-border bg-[--surface] px-3 py-2 text-sm font-medium text-[--text-secondary] hover:bg-[--surface-muted]"
          href={item.href}
          key={item.href}
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
}
