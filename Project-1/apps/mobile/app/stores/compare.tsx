import React from "react";
import { View, ScrollView, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Text, Button } from "../../src/components/ui";
import { useColors } from "../../src/theme";

const STORES = [
  {
    shop_name: "Sri Balaji Super Kirana",
    locality: "Wyra Road, Khammam",
    distance: "1.2 km",
    delivery_time: "20-30 min",
    total_basket_price: 432,
    savings_vs_mrp: 68,
    stock_coverage: "100% Items in Stock",
    rating: 4.8,
    highlights: ["Lowest Atta & Oil Prices", "Digital Khata Accepted", "Wholesale Tier Enabled"],
  },
  {
    shop_name: "Rythu Fresh Veggies Mandi",
    locality: "Gandhi Chowk, Khammam",
    distance: "2.1 km",
    delivery_time: "25-35 min",
    total_basket_price: 445,
    savings_vs_mrp: 55,
    stock_coverage: "95% Items in Stock",
    rating: 4.6,
    highlights: ["Direct Farm Harvested", "Daily Morning Fresh Stock"],
  },
  {
    shop_name: "Khammam Central Mart",
    locality: "Rotary Nagar, Khammam",
    distance: "3.4 km",
    delivery_time: "35-45 min",
    total_basket_price: 470,
    savings_vs_mrp: 30,
    stock_coverage: "100% Items in Stock",
    rating: 4.5,
    highlights: ["Packaged Goods Specialist", "All Payment Modes"],
  },
];

export default function StoreCompareScreen() {
  const c = useColors();
  const router = useRouter();

  return (
    <ScrollView style={[styles.container, { backgroundColor: c.bg }]} contentContainerStyle={styles.content}>
      <View style={{ gap: 4, marginBottom: 12 }}>
        <Text variant="title">Local Store Price Comparison</Text>
        <Text variant="small" muted>
          Why buy from an opaque dark warehouse? Compare identical grocery baskets across real verified Khammam stores.
        </Text>
      </View>

      {STORES.map((st, idx) => (
        <View key={st.shop_name} style={[styles.storeCard, { backgroundColor: c.card, borderColor: c.border }]}>
          <View style={styles.cardHeader}>
            <View style={{ flex: 1 }}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
                <Text style={{ fontWeight: "700", fontSize: 16 }}>{st.shop_name}</Text>
                {idx === 0 && (
                  <View style={{ backgroundColor: c.primary, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 }}>
                    <Text variant="small" style={{ color: "#fff", fontSize: 10, fontWeight: "700" }}>Best Value</Text>
                  </View>
                )}
              </View>
              <Text variant="small" muted>{st.locality} • {st.distance}</Text>
            </View>

            <View style={{ alignItems: "flex-end" }}>
              <Text style={{ fontSize: 18, fontWeight: "800", color: c.text }}>₹{st.total_basket_price}</Text>
              <Text variant="small" style={{ color: "#16a34a", fontWeight: "700" }}>
                Save ₹{st.savings_vs_mrp}
              </Text>
            </View>
          </View>

          <View style={[styles.metaRow, { backgroundColor: c.bg }]}>
            <View style={styles.metaItem}>
              <Ionicons name="time-outline" size={14} color={c.muted} />
              <Text variant="small" muted>{st.delivery_time}</Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="checkmark-circle-outline" size={14} color="#16a34a" />
              <Text variant="small" style={{ color: "#16a34a", fontWeight: "600" }}>{st.stock_coverage}</Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="star" size={14} color="#eab308" />
              <Text variant="small" style={{ fontWeight: "700" }}>{st.rating}</Text>
            </View>
          </View>

          <View style={styles.highlights}>
            {st.highlights.map((h) => (
              <Text key={h} variant="small" muted>• {h}</Text>
            ))}
          </View>

          <Button
            title="Select This Merchant"
            onPress={() => router.push("/(tabs)/grocery")}
            style={{ marginTop: 10 }}
          />
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, gap: 14 },
  storeCard: { padding: 16, borderRadius: 14, borderWidth: 1, gap: 10 },
  cardHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  metaRow: { flexDirection: "row", justifyContent: "space-between", padding: 8, borderRadius: 8 },
  metaItem: { flexDirection: "row", alignItems: "center", gap: 4 },
  highlights: { gap: 2 },
});
