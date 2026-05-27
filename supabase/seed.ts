import { createSeedClient } from "./seed/client";
import { seedMasterData, getCategoryIds } from "./seed/master";
import { seedSales } from "./seed/sales";
import { seedPurchases } from "./seed/purchases";
import { seedHr } from "./seed/hr";

async function main() {
  const supabase = createSeedClient();

  await seedMasterData(supabase);
  const categoryIds = await getCategoryIds(supabase);
  await seedSales(supabase);
  await seedPurchases(supabase, categoryIds);
  await seedHr(supabase);

  console.log("Seed data development selesai.");
}

main().catch((error) => {
  console.error("Seed data development gagal.");
  console.error(error);
  process.exit(1);
});
