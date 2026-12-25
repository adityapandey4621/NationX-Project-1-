import { calculateItemPrice } from "../src/state/grocery-cart";
import type { GroceryProduct } from "../src/lib/types";

const mockAttaProduct: GroceryProduct = {
  id: "prod-atta-1",
  name: "Aashirvaad Shudh Chakki Atta",
  category: "Staples & Grains",
  unit: "1 kg",
  mrp: 60,
  price: 52,
  stock_count: 50,
  effective_stock_status: "in_stock",
  shop_id: "shop-khammam-1",
  shop_name: "Sri Balaji Kirana",
  bulk_tiers: [
    { min_quantity: 3, discount_percentage: 10, unit_price: 46.8 }, // 10% off for 3+
    { min_quantity: 5, discount_percentage: 20, unit_price: 41.6 }, // 20% off for 5+
  ],
};

describe("grocery-cart: calculateItemPrice with bulk tiers", () => {
  it("returns base price when quantity is below first bulk tier", () => {
    const { unitPrice, discountPercentage } = calculateItemPrice(mockAttaProduct, 1);
    expect(unitPrice).toBe(52);
    expect(discountPercentage).toBe(0);
  });

  it("applies first tier discount when quantity hits min_quantity", () => {
    const { unitPrice, discountPercentage } = calculateItemPrice(mockAttaProduct, 3);
    expect(unitPrice).toBe(46.8);
    expect(discountPercentage).toBe(10);
  });

  it("applies highest tier discount when quantity hits highest tier", () => {
    const { unitPrice, discountPercentage } = calculateItemPrice(mockAttaProduct, 5);
    expect(unitPrice).toBe(41.6);
    expect(discountPercentage).toBe(20);
  });

  it("applies highest tier for quantities above the maximum tier", () => {
    const { unitPrice, discountPercentage } = calculateItemPrice(mockAttaProduct, 10);
    expect(unitPrice).toBe(41.6);
    expect(discountPercentage).toBe(20);
  });
});

