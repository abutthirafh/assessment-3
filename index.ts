// Import the functions needed to generate the sales report
import {
  loadSales,
  totalRevenue,
  salesByMethod,
  bestSeller
} from "./report.js";

// Main function that runs the sales reporting system
async function main(): Promise<void> {

  // Load all sales records from the sales.json file
  const sales = await loadSales();

  // Display the report title
  console.log("\nPROVISION SHOP DAILY SALES REPORT");
  console.log("----------------------------------");

  // Check whether there are any sales records
  if (sales.length === 0) {
    console.log("No sales recorded today.");
    return; // Stop the function if no sales are available
  }

  // Calculate total revenue and convert kobo to naira
  const revenue = totalRevenue(sales) / 100;

  // Count the number of cash transactions
  const cash = salesByMethod(sales, "cash");

  // Count the number of transfer transactions
  const transfer = salesByMethod(sales, "transfer");

  // Count the number of POS transactions
  const pos = salesByMethod(sales, "pos");

  // Find the product with the highest total quantity sold
  const bestItem = bestSeller(sales);

  // Calculate the total units sold for the best-selling product
  const bestQuantity =
    bestItem === null
      ? 0
      : sales
          .filter((sale) => sale.item === bestItem) // Select sales for the best-selling product
          .reduce((total, sale) => total + sale.quantity, 0); // Add their quantities together

  // Display the total revenue in Nigerian naira
  console.log(`Total revenue: ₦${revenue.toLocaleString("en-NG")}`);

  // Display the number of cash transactions
  console.log(`Cash transactions: ${cash}`);

  // Display the number of transfer transactions
  console.log(`Transfer transactions: ${transfer}`);

  // Display the number of POS transactions
  console.log(`POS transactions: ${pos}`);

  // Display the best-selling product and its total quantity
  if (bestItem !== null) {
    console.log(
      `Best-selling item: ${bestItem} (${bestQuantity} units)`
    );
  }
}

// Run the main function and handle any unexpected errors
main().catch((error: unknown) => {

  // Display an error message if the report cannot be generated
  console.error("Unable to generate sales report:", error);

  // Set the process exit code to indicate that an error occurred
  process.exitCode = 1;
});