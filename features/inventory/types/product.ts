export type Product = {
  id: string;
  barcode: string;
  itemNumber: string;
  brand: string;
  color: string;
  size: string;
  type: string;
  quantity: number;
  boxCode: string;
  batchCode: string;
  status: "active" | "passive";
};