// Define the allowed payment methods for sales transactions
export type PaymentMethod = "cash" | "transfer" | "pos";

// Define the structure of a sales record using an interface
export interface Sale {

  // Store the name of the product sold
  item: string;

  // Store the quantity of the product sold
  quantity: number;

  // Store the price of one unit in kobo
  priceKobo: number;

  // Store the payment method used for the transaction
  method: PaymentMethod;
}