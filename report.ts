// Import readFile to read data from the sales.json file
import { readFile } from "node:fs/promises";

// Import the Sale interface and PaymentMethod type
import type { Sale, PaymentMethod } from "./types.js";

// Load sales records from the JSON file
export async function loadSales(): Promise<Sale[]> {
  try {
    // Read the contents of sales.json as text
    const content = await readFile("sales.json", "utf8");

    // Convert the JSON text into JavaScript data
    const data: unknown = JSON.parse(content);

    // Check that the loaded data is an array
    if (!Array.isArray(data)) {
      throw new Error("Invalid sales data");
    }

    // Return the sales records as an array of Sale objects
    return data as Sale[];

  } catch (error) {

    // Check whether the error happened because sales.json does not exist
    if (
      error instanceof Error &&
      "code" in error &&
      error.code === "ENOENT"
    ) {
      // Return an empty array if the file is missing
      return [];
    }

    // Throw other errors so they can be handled elsewhere
    throw error;
  }
}

// Calculate the total revenue from all sales in kobo
export function totalRevenue(sales: Sale[]): number {

  // Start the revenue total at zero
  let total = 0;

  // Go through each sale record
  for (const sale of sales) {

    // Multiply quantity by price and add it to the total
    total += sale.quantity * sale.priceKobo;
  }

  // Return the total revenue in kobo
  return total;
}

// Count the number of transactions made using a particular payment method
export function salesByMethod(
  sales: Sale[],
  method: PaymentMethod
): number {

  // Start the transaction counter at zero
  let count = 0;

  // Check each sale record
  for (const sale of sales) {

    // Increase the counter when the payment method matches
    if (sale.method === method) {
      count++;
    }
  }

  // Return the total number of matching transactions
  return count;
}

// Find the product with the highest total quantity sold
export function bestSeller(sales: Sale[]): string | null {

  // Return null if there are no sales records
  if (sales.length === 0) {
    return null;
  }

  // Create a Map to store each product and its total quantity
  const quantities = new Map<string, number>();

  // Go through all sales records
  for (const sale of sales) {

    // Get the current quantity for the product, or zero if it is new
    const current = quantities.get(sale.item) ?? 0;

    // Add the current sale quantity to the product's total
    quantities.set(
      sale.item,
      current + sale.quantity
    );
  }

  // Store the name of the best-selling product
  let bestItem: string | null = null;

  // Store the highest quantity sold so far
  let highestQuantity = 0;

  // Go through each product and its total quantity
  for (const [item, quantity] of quantities) {

    // Check whether this product has the highest quantity
    if (quantity > highestQuantity) {

      // Update the best-selling product
      highestQuantity = quantity;
      bestItem = item;
    }
  }

  // Return the name of the best-selling product
  return bestItem;
}