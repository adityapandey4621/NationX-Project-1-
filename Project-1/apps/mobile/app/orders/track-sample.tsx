import React from "react";
import { View, ScrollView, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Text, Button } from "../../src/components/ui";
import { useColors } from "../../src/theme";

export default function TrackOrderScreen() {
  const c = useColors();
  const router = useRouter();

  const STEPS = [
    { title: "Order Confirmed", time: "08:15 PM", done: true, desc: "Received by Sri Balaji Super Kirana" },
    { title: "Merchant Packed", time: "08:21 PM", done: true, desc: "Sealed & ready for runner batch pickup" },
    { title: "Runner Out for Delivery", time: "08:26 PM", done: true, current: true, desc: "Ravi Kumar (Shared Batch 2/3 drops)" },
    { title: "Delivery & Secure Handover", time: "Est. 08:38 PM", done: false, desc: "Provide Secure POD PIN to receive" },
  ];

  return (
    <ScrollView style={[styles.container, { backgroundColor: c.bg }]} contentContainerStyle={styles.content}>
      {/* Top Tracking Header */}
      <View style={[styles.card, { backgroundColor: c.card, borderColor: c.border }]}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
          <View>
            <Text variant="small" muted>Order #NX-KHM-8841</Text>
            <Text style={{ fontWeight: "800", fontSize: 18, marginTop: 2 }}>Arriving in ~12 mins</Text>
          </View>
          <View style={{ backgroundColor: c.primary, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 }}>
            <Text variant="small" style={{ color: "#fff", fontWeight: "700" }}>Shared Batch Run</Text>
          </View>
        </View>

        {/* Secure POD PIN */}
        <View style={[styles.pinBox, { backgroundColor: c.bg, borderColor: c.primary }]}>
          <View>
            <Text variant="small" muted>Secure Delivery PIN (POD)</Text>
            <Text style={{ fontSize: 22, fontWeight: "900", letterSpacing: 4, color: c.primary }}>4821</Text>
          </View>
          <Ionicons name="shield-checkmark" size={28} color={c.primary} />
        </View>
        <Text variant="small" muted>
          Share this 4-digit PIN with the runner only after inspecting your items.
        </Text>
      </View>

      {/* Runner Information */}
      <View style={[styles.card, { backgroundColor: c.card, borderColor: c.border }]}>
        <Text variant="large" style={{ marginBottom: 8 }}>Delivery Partner</Text>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
          <View style={[styles.avatar, { backgroundColor: c.primary }]}>
            <Ionicons name="person" size={20} color="#fff" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontWeight: "700" }}>Ravi Kumar</Text>
            <Text variant="small" muted>Electric Scooter • Pooled Locality Runner</Text>
          </View>
          <Button title="Call Partner" variant="outline" onPress={() => {}} />
        </View>
      </View>

      {/* Step Timeline */}
      <View style={[styles.card, { backgroundColor: c.card, borderColor: c.border }]}>
        <Text variant="large" style={{ marginBottom: 12 }}>Live Dispatch Timeline</Text>
        {STEPS.map((step, idx) => (
          <View key={step.title} style={styles.stepRow}>
            <View style={styles.bulletCol}>
              <View
                style={[
                  styles.bullet,
                  step.done ? { backgroundColor: "#16a34a" } : { backgroundColor: c.border },
                  step.current && { backgroundColor: c.primary, transform: [{ scale: 1.25 }] },
                ]}
              >
                {step.done && <Ionicons name="checkmark" size={11} color="#fff" />}
              </View>
              {idx < STEPS.length - 1 && (
                <View
                  style={[
                    styles.line,
                    { backgroundColor: step.done ? "#16a34a" : c.border },
                  ]}
                />
              )}
            </View>

            <View style={{ flex: 1, paddingBottom: 16 }}>
              <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                <Text style={{ fontWeight: "700", color: step.done ? c.text : c.muted }}>{step.title}</Text>
                <Text variant="small" muted>{step.time}</Text>
              </View>
              <Text variant="small" muted style={{ marginTop: 2 }}>{step.desc}</Text>
            </View>
          </View>
        ))}
      </View>

      <Button title="Back to Groceries" variant="outline" onPress={() => router.replace("/(tabs)/grocery")} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, gap: 12, paddingBottom: 50 },
  card: { padding: 16, borderRadius: 14, borderWidth: 1, gap: 10 },
  pinBox: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 12, borderRadius: 10, borderWidth: 1.5, marginTop: 4 },
  avatar: { width: 42, height: 42, borderRadius: 21, alignItems: "center", justifyContent: "center" },
  stepRow: { flexDirection: "row", gap: 12 },
  bulletCol: { alignItems: "center", width: 20 },
  bullet: { width: 18, height: 18, borderRadius: 9, alignItems: "center", justifyContent: "center", marginTop: 2 },
  line: { width: 2, flex: 1, marginVertical: 2 },
});
