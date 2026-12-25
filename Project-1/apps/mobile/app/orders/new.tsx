import React, { useState } from "react";
import { View, ScrollView, TextInput, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Text, Button } from "../../src/components/ui";
import { useColors } from "../../src/theme";
import { useGroceryCart } from "../../src/state/grocery-cart";

export default function NewOrderScreen() {
  const c = useColors();
  const router = useRouter();
  const { items, totals, deliverySpeed, clearCart } = useGroceryCart();

  const [address, setAddress] = useState("Flat 402, Sai Residency, Wyra Road, Khammam");
  const [phone, setPhone] = useState("+91 98480 22338");
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "cod" | "khata">("upi");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handlePlaceOrder = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      clearCart();
      router.replace("/orders/track-sample");
    }, 1200);
  };

  if (items.length === 0) {
    return (
      <View style={[styles.emptyContainer, { backgroundColor: c.bg }]}>
        <Ionicons name="cart-outline" size={54} color={c.muted} />
        <Text variant="title">Your cart is empty</Text>
        <Text muted>Browse groceries and daily essentials to get started.</Text>
        <Button title="Shop Groceries" onPress={() => router.push("/(tabs)/grocery")} />
      </View>
    );
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: c.bg }]} contentContainerStyle={styles.content}>
      {/* Delivery Speed Summary Banner */}
      <View style={[styles.speedBanner, { backgroundColor: c.card, borderColor: c.border }]}>
        <Ionicons
          name={deliverySpeed === "eco_batch" ? "leaf-outline" : "flash-outline"}
          size={20}
          color={c.primary}
        />
        <View style={{ flex: 1 }}>
          <Text style={{ fontWeight: "700" }}>
            {deliverySpeed === "eco_batch" ? "Shared Batch Delivery" : "Express Dedicated Delivery"}
          </Text>
          <Text variant="small" muted>
            {deliverySpeed === "eco_batch"
              ? "Free pooled delivery with nearby orders (30-45 min)"
              : "Direct express runner delivery (15-25 min • ₹25)"}
          </Text>
        </View>
      </View>

      {/* Items list */}
      <View style={[styles.card, { backgroundColor: c.card, borderColor: c.border }]}>
        <Text variant="large" style={{ marginBottom: 10 }}>Order Summary ({totals.itemCount} items)</Text>
        {items.map((it) => (
          <View key={it.product.id} style={styles.itemRow}>
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: "600" }}>{it.product.name}</Text>
              <Text variant="small" muted>
                {it.quantity} x ₹{it.effectiveUnitPrice} ({it.product.unit})
              </Text>
            </View>
            <Text style={{ fontWeight: "700" }}>₹{it.totalPrice}</Text>
          </View>
        ))}
      </View>

      {/* Delivery Address */}
      <View style={[styles.card, { backgroundColor: c.card, borderColor: c.border }]}>
        <Text variant="large" style={{ marginBottom: 6 }}>Delivery Address & Contact</Text>
        <TextInput
          value={address}
          onChangeText={setAddress}
          style={[styles.input, { color: c.text, borderColor: c.border, backgroundColor: c.bg }]}
          placeholder="Address"
        />
        <TextInput
          value={phone}
          onChangeText={setPhone}
          style={[styles.input, { color: c.text, borderColor: c.border, backgroundColor: c.bg, marginTop: 8 }]}
          placeholder="Phone Number"
        />
      </View>

      {/* Payment Modes (Includes Traditional Digital Khata) */}
      <View style={[styles.card, { backgroundColor: c.card, borderColor: c.border }]}>
        <Text variant="large" style={{ marginBottom: 10 }}>Select Payment Mode</Text>
        <View style={styles.payOptions}>
          <Button
            title="Instant UPI"
            variant={paymentMethod === "upi" ? "primary" : "outline"}
            onPress={() => setPaymentMethod("upi")}
          />
          <Button
            title="Cash on Delivery"
            variant={paymentMethod === "cod" ? "primary" : "outline"}
            onPress={() => setPaymentMethod("cod")}
          />
          <Button
            title="Digital Khata (Monthly)"
            variant={paymentMethod === "khata" ? "primary" : "outline"}
            onPress={() => setPaymentMethod("khata")}
          />
        </View>
        {paymentMethod === "khata" && (
          <Text variant="small" style={{ color: c.primary, marginTop: 8 }}>
            ✓ Verified customer monthly ledger. Settle balances at month end with your shopkeeper.
          </Text>
        )}
      </View>

      {/* Bill Breakdown */}
      <View style={[styles.card, { backgroundColor: c.card, borderColor: c.border }]}>
        <View style={styles.billRow}>
          <Text muted>Item Total (MRP)</Text>
          <Text style={{ textDecorationLine: "line-through" }} muted>₹{totals.grossAmount}</Text>
        </View>
        <View style={styles.billRow}>
          <Text style={{ color: "#16a34a", fontWeight: "600" }}>Retail & Bulk Savings</Text>
          <Text style={{ color: "#16a34a", fontWeight: "700" }}>- ₹{totals.totalSavings}</Text>
        </View>
        <View style={styles.billRow}>
          <Text muted>Delivery Fee</Text>
          <Text style={{ fontWeight: "700" }}>
            {totals.deliveryFee === 0 ? "FREE" : `₹${totals.deliveryFee}`}
          </Text>
        </View>
        <View style={styles.billRow}>
          <Text muted>Handling / Packaging Fee</Text>
          <Text style={{ color: "#16a34a", fontWeight: "700" }}>₹0 (No Hidden Fees)</Text>
        </View>
        <View style={[styles.billRow, { borderTopWidth: 1, borderTopColor: c.border, paddingTop: 8, marginTop: 6 }]}>
          <Text style={{ fontWeight: "800", fontSize: 16 }}>To Pay</Text>
          <Text style={{ fontWeight: "800", fontSize: 18, color: c.text }}>₹{totals.finalPayable}</Text>
        </View>
      </View>

      <Button
        title={isSubmitting ? "Placing Order..." : `Confirm Order • ₹${totals.finalPayable}`}
        disabled={isSubmitting}
        onPress={handlePlaceOrder}
        style={{ marginTop: 8 }}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, gap: 12, paddingBottom: 60 },
  emptyContainer: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24, gap: 12 },
  speedBanner: { flexDirection: "row", alignItems: "center", gap: 10, padding: 14, borderRadius: 12, borderWidth: 1 },
  card: { padding: 16, borderRadius: 14, borderWidth: 1 },
  itemRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 6 },
  input: { borderWidth: 1, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 8, fontSize: 14 },
  payOptions: { flexDirection: "row", gap: 8, flexWrap: "wrap" },
  billRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 4 },
});
