import React, { createContext, useContext, useEffect, useState, useMemo } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { GroceryProduct, DeliverySpeed, DeliveryEstimate } from "../lib/types";

const CART_STORAGE_KEY = "nationx:grocery_cart:v1";

export interface CartItem {
  product: GroceryProduct;
  quantity: number;
  effectiveUnitPrice: number;
  totalPrice: number;
  appliedDiscountPercentage: number;
}

export interface CartTotals {
  itemCount: number;
  grossAmount: number; // MRP total
  netAmount: number;   // after retail + bulk tier discounts
  totalSavings: number;
  deliveryFee: number;
  finalPayable: number;
}

interface GroceryCartContextType {
  items: CartItem[];
  addItem: (product: GroceryProduct, quantity?: number) => void;
  removeItem: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  deliverySpeed: DeliverySpeed;
  setDeliverySpeed: (speed: DeliverySpeed) => void;
  deliveryEstimates: Record<DeliverySpeed, DeliveryEstimate>;
  totals: CartTotals;
  isHydrated: boolean;
}

const GroceryCartContext = createContext<GroceryCartContextType | null>(null);

/**
 * Calculates effective unit price considering multi-tier bulk wholesale discounts.
 * e.g., Base price ₹100, Tier: 5+ items -> 15% discount = ₹85 unit price.
 */
export function calculateItemPrice(product: GroceryProduct, quantity: number): {
  unitPrice: number;
  discountPercentage: number;
} {
  let effectivePrice = product.price;
  let maxDiscount = 0;

  if (product.bulk_tiers && product.bulk_tiers.length > 0) {
    // Sort descending by min_quantity
    const sortedTiers = [...product.bulk_tiers].sort((a, b) => b.min_quantity - a.min_quantity);
    for (const tier of sortedTiers) {
      if (quantity >= tier.min_quantity) {
        effectivePrice = tier.unit_price;
        maxDiscount = tier.discount_percentage;
        break;
      }
    }
  }

  return { unitPrice: effectivePrice, discountPercentage: maxDiscount };
}

export const DELIVERY_OPTIONS: Record<DeliverySpeed, DeliveryEstimate> = {
  express: {
    speed: "express",
    label: "Express Dedicated (15-25 min)",
    estimated_mins: 20,
    fee_inr: 25,
  },
  eco_batch: {
    speed: "eco_batch",
    label: "Eco Shared Batch (30-45 min)",
    estimated_mins: 40,
    fee_inr: 0, // Free pooled delivery
    savings_inr: 25,
  },
};

export function GroceryCartProvider({ children }: { children: React.ReactNode }) {
  const [itemsMap, setItemsMap] = useState<Map<string, { product: GroceryProduct; quantity: number }>>(new Map());
  const [deliverySpeed, setDeliverySpeed] = useState<DeliverySpeed>("eco_batch");
  const [isHydrated, setIsHydrated] = useState(false);

  // Restore cart on app launch
  useEffect(() => {
    let mounted = true;
    AsyncStorage.getItem(CART_STORAGE_KEY)
      .then((raw) => {
        if (raw && mounted) {
          try {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) {
              const newMap = new Map();
              for (const item of parsed) {
                if (item?.product?.id && item.quantity > 0) {
                  newMap.set(item.product.id, { product: item.product, quantity: item.quantity });
                }
              }
              setItemsMap(newMap);
            }
          } catch {
            // ignore corrupted cache
          }
        }
      })
      .finally(() => {
        if (mounted) setIsHydrated(true);
      });
    return () => {
      mounted = false;
    };
  }, []);

  // Save cart whenever updated
  useEffect(() => {
    if (!isHydrated) return;
    const serializable = Array.from(itemsMap.values());
    AsyncStorage.setItem(CART_STORAGE_KEY, JSON.stringify(serializable)).catch(() => {});
  }, [itemsMap, isHydrated]);

  const addItem = (product: GroceryProduct, qty = 1) => {
    setItemsMap((prev) => {
      const next = new Map(prev);
      const existing = next.get(product.id);
      const newQty = (existing?.quantity ?? 0) + qty;
      next.set(product.id, { product, quantity: newQty });
      return next;
    });
  };

  const removeItem = (productId: string) => {
    setItemsMap((prev) => {
      const next = new Map(prev);
      next.delete(productId);
      return next;
    });
  };

  const setQuantity = (productId: string, quantity: number) => {
    setItemsMap((prev) => {
      const next = new Map(prev);
      if (quantity <= 0) {
        next.delete(productId);
      } else {
        const existing = next.get(productId);
        if (existing) {
          next.set(productId, { product: existing.product, quantity });
        }
      }
      return next;
    });
  };

  const clearCart = () => {
    setItemsMap(new Map());
  };

  const items: CartItem[] = useMemo(() => {
    return Array.from(itemsMap.values()).map(({ product, quantity }) => {
      const { unitPrice, discountPercentage } = calculateItemPrice(product, quantity);
      return {
        product,
        quantity,
        effectiveUnitPrice: unitPrice,
        totalPrice: unitPrice * quantity,
        appliedDiscountPercentage: discountPercentage,
      };
    });
  }, [itemsMap]);

  const totals: CartTotals = useMemo(() => {
    let itemCount = 0;
    let grossAmount = 0;
    let netAmount = 0;

    for (const item of items) {
      itemCount += item.quantity;
      grossAmount += item.product.mrp * item.quantity;
      netAmount += item.totalPrice;
    }

    const deliveryFee = items.length === 0 ? 0 : DELIVERY_OPTIONS[deliverySpeed].fee_inr;
    const totalSavings = Math.max(0, grossAmount - netAmount);
    const finalPayable = netAmount + deliveryFee;

    return {
      itemCount,
      grossAmount,
      netAmount,
      totalSavings,
      deliveryFee,
      finalPayable,
    };
  }, [items, deliverySpeed]);

  return (
    <GroceryCartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        setQuantity,
        clearCart,
        deliverySpeed,
        setDeliverySpeed,
        deliveryEstimates: DELIVERY_OPTIONS,
        totals,
        isHydrated,
      }}
    >
      {children}
    </GroceryCartContext.Provider>
  );
}

export function useGroceryCart() {
  const ctx = useContext(GroceryCartContext);
  if (!ctx) {
    throw new Error("useGroceryCart must be used within a GroceryCartProvider");
  }
  return ctx;
}

