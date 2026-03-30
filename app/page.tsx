import { InventoryTable } from "@/features/inventory/components/InventoryTable";
import { mockProducts } from "@/features/inventory/data";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white px-6 py-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">
            Inventory Listing Ops
          </h1>
          <p className="mt-2 text-zinc-400">
            Initial inventory management screen
          </p>
        </div>

        <InventoryTable products={mockProducts} />
      </div>
    </main>
  );
}