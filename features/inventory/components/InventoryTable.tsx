import type { Product } from "../types/product";

type InventoryTableProps = {
  products: Product[];
};

export function InventoryTable({ products }: InventoryTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-900">
      <table className="min-w-full text-sm text-left text-zinc-300">
        <thead className="bg-zinc-800 text-zinc-200">
          <tr>
            <th className="px-4 py-3">Barcode</th>
            <th className="px-4 py-3">Item Number</th>
            <th className="px-4 py-3">Brand</th>
            <th className="px-4 py-3">Color</th>
            <th className="px-4 py-3">Size</th>
            <th className="px-4 py-3">Type</th>
            <th className="px-4 py-3">Quantity</th>
            <th className="px-4 py-3">Box</th>
            <th className="px-4 py-3">Batch</th>
            <th className="px-4 py-3">Status</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id} className="border-t border-zinc-800">
              <td className="px-4 py-3">{product.barcode}</td>
              <td className="px-4 py-3">{product.itemNumber}</td>
              <td className="px-4 py-3">{product.brand}</td>
              <td className="px-4 py-3">{product.color}</td>
              <td className="px-4 py-3">{product.size}</td>
              <td className="px-4 py-3">{product.type}</td>
              <td className="px-4 py-3">{product.quantity}</td>
              <td className="px-4 py-3">{product.boxCode}</td>
              <td className="px-4 py-3">{product.batchCode}</td>
              <td className="px-4 py-3">{product.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}