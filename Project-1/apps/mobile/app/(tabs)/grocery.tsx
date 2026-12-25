import React, { useState, useMemo } from "react";
import { View, ScrollView, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Text, Button } from "../../src/components/ui";
import { useColors } from "../../src/theme";
import { useGroceryCart } from "../../src/state/grocery-cart";
import type { GroceryProduct } from "../../src/lib/types";

// Curated high-velocity daily grocery essentials in Khammam
export const INITIAL_GROCERY_CATALOG: GroceryProduct[] = [
  {
    id: "groc-milk-1",
    name: "Heritage Daily Fresh Whole Milk",
    name_te: "హెరిటేజ్ తాజా పాలు",
    category: "Dairy & Milk",
    unit: "500 ml",
    mrp: 38,
    price: 35,
    stock_count: 85,
    effective_stock_status: "in_stock",
    shop_id: "shop-khammam-dairy",
    shop_name: "Khammam Krishna Milk Point",
    bulk_tiers: [{ min_quantity: 4, discount_percentage: 10, unit_price: 31.5 }],
  },
  {
    id: "groc-bread-1",
    name: "Modern Brown Whole Wheat Bread",
    name_te: "గోధుమ బ్రెడ్",
    category: "Bakery & Breads",
    unit: "400 g",
    mrp: 50,
    price: 44,
    stock_count: 30,
    effective_stock_status: "in_stock",
    shop_id: "shop-khammam-bakery",
    shop_name: "Iyengar Brothers Bakery",
  },
  {
    id: "groc-atta-1",
    name: "Aashirvaad Shudh Chakki Atta",
    name_te: "ఆశీర్వాద్ చక్కి గోధుమ పిండి",
    category: "Staples & Grains",
    unit: "5 kg",
    mrp: 275,
    price: 245,
    stock_count: 60,
    effective_stock_status: "in_stock",
    shop_id: "shop-balaji-kirana",
    shop_name: "Sri Balaji Super Kirana",
    bulk_tiers: [
      { min_quantity: 2, discount_percentage: 8, unit_price: 225.4 },
      { min_quantity: 4, discount_percentage: 15, unit_price: 208.25 },
    ],
  },
  {
    id: "groc-oil-1",
    name: "Fortune Sunlite Refined Sunflower Oil",
    name_te: "ఫార్చ్యూన్ సన్‌ఫ్లవర్ నూనె",
    category: "Edible Oils & Ghee",
    unit: "1 L Pouch",
    mrp: 145,
    price: 128,
    stock_count: 45,
    effective_stock_status: "in_stock",
    shop_id: "shop-balaji-kirana",
    shop_name: "Sri Balaji Super Kirana",
    bulk_tiers: [{ min_quantity: 3, discount_percentage: 10, unit_price: 115.2 }],
  },
  {
    id: "groc-tomato-1",
    name: "Fresh Farm Red Tomatoes (Local Khammam)",
    name_te: "తాజా నాటు టమాటాలు",
    category: "Fresh Vegetables",
    unit: "1 kg",
    mrp: 40,
    price: 28,
    stock_count: 120,
    effective_stock_status: "in_stock",
    shop_id: "shop-rythu-bazaar",
    shop_name: "Rythu Fresh Veggies Mandi",
    bulk_tiers: [{ min_quantity: 3, discount_percentage: 15, unit_price: 23.8 }],
  },
  {
    id: "groc-onion-1",
    name: "Nashik Medium Pink Onions",
    name_te: "నాసిక్ ఉల్లిపాయలు",
    category: "Fresh Vegetables",
    unit: "2 kg",
    mrp: 80,
    price: 64,
    stock_count: 90,
    effective_stock_status: "in_stock",
    shop_id: "shop-rythu-bazaar",
    shop_name: "Rythu Fresh Veggies Mandi",
  },
];

const CATEGORIES = ["All", "Dairy & Milk", "Fresh Vegetables", "Staples & Grains", "Edible Oils & Ghee", "Bakery & Breads"];

export default function GroceryScreen() {
  const c = useColors();
  const router = useRouter();
  const { items, addItem, removeItem, totals, deliverySpeed, setDeliverySpeed } = useGroceryCart();
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts = useMemo(() => {
    if (selectedCategory === "All") return INITIAL_GROCERY_CATALOG;
    return INITIAL_GROCERY_CATALOG.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <View style={[styles.container, { backgroundColor: c.bg }]}>
      {/* Top Banner: Blinkit Loopholes Solver Highlights */}
      <View style={[styles.headerBanner, { backgroundColor: c.card, borderBottomColor: c.border }]}>
        <View style={styles.headerRow}>
          <View style={{ flex: 1 }}>
            <Text variant="title">Instant Groceries & Bulk</Text>
            <Text variant="small" muted>
              Khammam • Real Local Kiranas • Zero Surge Fees
            </Text>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Compare stores"
            onPress={() => router.push("/stores/compare")}
            style={[styles.compareBtn, { borderColor: c.primary }]}
          >
            <Ionicons name="git-compare-outline" size={16} color={c.primary} />
            <Text variant="small" style={{ color: c.primary, fontWeight: "600" }}>
              Compare
            </Text>
          </Pressable>
        </View>

        {/* Speed Selector: Express 15-25m vs Free Pooled Batch */}
        <View style={[styles.deliveryToggleRow, { backgroundColor: c.bg }]}>
          <Pressable
            onPress={() => setDeliverySpeed("eco_batch")}
            style={[
              styles.toggleBtn,
              deliverySpeed === "eco_batch" && { backgroundColor: c.primary },
            ]}
          >
            <Ionicons
              name="leaf-outline"
              size={15}
              color={deliverySpeed === "eco_batch" ? "#fff" : c.muted}
            />
            <Text
              variant="small"
              style={[
                styles.toggleText,
                deliverySpeed === "eco_batch" ? { color: "#fff", fontWeight: "700" } : { color: c.muted },
              ]}
            >
              Eco Shared Batch (FREE)
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setDeliverySpeed("express")}
            style={[
              styles.toggleBtn,
              deliverySpeed === "express" && { backgroundColor: c.primary },
            ]}
          >
            <Ionicons
              name="flash-outline"
              size={15}
              color={deliverySpeed === "express" ? "#fff" : c.muted}
            />
            <Text
              variant="small"
              style={[
                styles.toggleText,
                deliverySpeed === "express" ? { color: "#fff", fontWeight: "700" } : { color: c.muted },
              ]}
            >
              Express (15-25 min • ₹25)
            </Text>
          </Pressable>
        </View>
      </View>

      {/* Category Pills Rail */}
      <View style={{ height: 50, borderBottomWidth: 1, borderBottomColor: c.border }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryScroll}>
          {CATEGORIES.map((cat) => (
            <Pressable
              key={cat}
              onPress={() => setSelectedCategory(cat)}
              style={[
                styles.catPill,
                selectedCategory === cat ? { backgroundColor: c.primary } : { backgroundColor: c.card, borderColor: c.border, borderWidth: 1 },
              ]}
            >
              <Text
                variant="small"
                style={{ color: selectedCategory === cat ? "#fff" : c.text, fontWeight: "600" }}
              >
                {cat}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      {/* Product Grid */}
      <ScrollView contentContainerStyle={styles.productList}>
        {filteredProducts.map((prod) => {
          const cartItem = items.find((i) => i.product.id === prod.id);
          const qty = cartItem?.quantity ?? 0;
          const firstTier = prod.bulk_tiers && prod.bulk_tiers.length > 0 ? prod.bulk_tiers[0] : null;

          return (
            <View key={prod.id} style={[styles.productCard, { backgroundColor: c.card, borderColor: c.border }]}>
              <View style={{ flex: 1, paddingRight: 8 }}>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 6, marginBottom: 4 }}>
                  <Text variant="small" muted>{prod.category}</Text>
                  {firstTier && (
                    <View style={{ backgroundColor: c.primary, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 }}>
                      <Text variant="small" style={{ color: "#fff", fontSize: 10, fontWeight: "700" }}>Wholesale Tiers</Text>
                    </View>
                  )}
                </View>
                <Text style={{ fontWeight: "700", fontSize: 15 }}>{prod.name}</Text>
                {prod.name_te && <Text variant="small" muted>{prod.name_te}</Text>}
                <Text variant="small" muted style={{ marginTop: 2 }}>
                  Unit: {prod.unit} • Sold by {prod.shop_name}
                </Text>

                {/* Bulk Tier Notification */}
                {firstTier && (
                  <View style={[styles.bulkHint, { backgroundColor: c.bg }]}>
                    <Ionicons name="pricetag-outline" size={13} color={c.primary} />
                    <Text variant="small" style={{ color: c.primary, fontSize: 12 }}>
                      Buy {firstTier.min_quantity}+ to get {firstTier.discount_percentage}% OFF
                    </Text>
                  </View>
                )}

                {/* Pricing row */}
                <View style={{ flexDirection: "row", alignItems: "baseline", gap: 8, marginTop: 8 }}>
                  <Text style={{ fontSize: 17, fontWeight: "800", color: c.text }}>₹{prod.price}</Text>
                  <Text variant="small" style={{ textDecorationLine: "line-through", color: c.muted }}>
                    ₹{prod.mrp}
                  </Text>
                  <Text variant="small" style={{ color: "#16a34a", fontWeight: "700" }}>
                    Save ₹{prod.mrp - prod.price}
                  </Text>
                </View>
              </View>

              {/* Action Button: Quantity Controller */}
              <View style={styles.qtyContainer}>
                {qty === 0 ? (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`Add ${prod.name} to cart`}
                    onPress={() => addItem(prod)}
                    style={[styles.addBtn, { backgroundColor: c.primary }]}
                  >
                    <Ionicons name="add" size={16} color="#fff" />
                    <Text style={{ color: "#fff", fontWeight: "700", fontSize: 13 }}>ADD</Text>
                  </Pressable>
                ) : (
                  <View style={[styles.stepperRow, { borderColor: c.primary }]}>
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel="Decrease quantity"
                      onPress={() => removeItem(prod.id)}
                      style={styles.stepperBtn}
                    >
                      <Ionicons name="remove" size={16} color={c.primary} />
                    </Pressable>
                    <Text style={{ fontWeight: "800", fontSize: 14, minWidth: 20, textAlign: "center" }}>
                      {qty}
                    </Text>
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel="Increase quantity"
                      onPress={() => addItem(prod)}
                      style={styles.stepperBtn}
                    >
                      <Ionicons name="add" size={16} color={c.primary} />
                    </Pressable>
                  </View>
                )}
              </View>
            </View>
          );
        })}

        {/* Cannot find what you're looking for banner */}
        <View style={[styles.helpBanner, { backgroundColor: c.card, borderColor: c.border }]}>
          <Ionicons name="help-buoy-outline" size={24} color={c.primary} />
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={{ fontWeight: "700" }}>Missing an item or brand?</Text>
            <Text variant="small" muted>
              Our local merchants can locate specialty or unlisted products for you.
            </Text>
          </View>
          <Button
            title="Find It"
            variant="outline"
            onPress={() => router.push("/help")}
          />
        </View>
      </ScrollView>

      {/* Floating Bottom Cart Bar */}
      {totals.itemCount > 0 && (
        <View style={[styles.floatingCartBar, { backgroundColor: c.card, borderTopColor: c.border }]}>
          <View>
            <Text style={{ fontWeight: "800", fontSize: 16 }}>
              ₹{totals.finalPayable}{" "}
              <Text variant="small" style={{ fontWeight: "normal", color: c.muted }}>
                ({totals.itemCount} items)
              </Text>
            </Text>
            <Text variant="small" style={{ color: "#16a34a", fontWeight: "600" }}>
              Total Savings: ₹{totals.totalSavings}
            </Text>
          </View>

          <Button
            title="View Cart & Pay"
            onPress={() => router.push("/orders/new")}
            style={{ paddingHorizontal: 20 }}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerBanner: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 10, borderBottomWidth: 1 },
  headerRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  compareBtn: { flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 10, paddingVertical: 6, borderWidth: 1, borderRadius: 20 },
  deliveryToggleRow: { flexDirection: "row", marginTop: 10, borderRadius: 10, padding: 3, gap: 4 },
  toggleBtn: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 5, paddingVertical: 6, borderRadius: 8 },
  toggleText: { fontSize: 12 },
  categoryScroll: { paddingHorizontal: 16, alignItems: "center", gap: 8 },
  catPill: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 18 },
  productList: { padding: 16, gap: 12, paddingBottom: 90 },
  productCard: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 14, borderRadius: 14, borderWidth: 1 },
  bulkHint: { flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, marginTop: 6 },
  qtyContainer: { alignItems: "center", justifyContent: "center" },
  addBtn: { flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 8 },
  stepperRow: { flexDirection: "row", alignItems: "center", borderWidth: 1.5, borderRadius: 8 },
  stepperBtn: { paddingHorizontal: 10, paddingVertical: 6 },
  helpBanner: { flexDirection: "row", alignItems: "center", gap: 12, padding: 16, borderRadius: 14, borderWidth: 1, marginTop: 8 },
  floatingCartBar: { position: "absolute", bottom: 0, left: 0, right: 0, flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 20, paddingVertical: 14, borderTopWidth: 1 },
});
