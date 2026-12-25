import React, { useEffect, useState } from "react";
import { Modal, View, StyleSheet, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Text, Button } from "./ui";
import { useColors } from "../theme";
import { checkForApkUpdate, triggerApkDownload } from "../lib/updater";
import type { AppVersionInfo } from "../lib/types";

export function InAppUpdateNotifier() {
  const c = useColors();
  const [updateInfo, setUpdateInfo] = useState<AppVersionInfo | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [isMandatory, setIsMandatory] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    let mounted = true;
    checkForApkUpdate().then((res) => {
      if (mounted && res.hasUpdate && res.info) {
        setUpdateInfo(res.info);
        setIsMandatory(res.isMandatory);
        setModalVisible(true);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  if (!modalVisible || !updateInfo) return null;

  const handleUpdate = async () => {
    setIsDownloading(true);
    await triggerApkDownload(updateInfo.download_url);
    setIsDownloading(false);
  };

  return (
    <Modal
      transparent
      animationType="fade"
      visible={modalVisible}
      onRequestClose={() => {
        if (!isMandatory) setModalVisible(false);
      }}
    >
      <View style={styles.overlay}>
        <View style={[styles.modalCard, { backgroundColor: c.card, borderColor: c.border }]}>
          <View style={[styles.iconCircle, { backgroundColor: c.primary }]}>
            <Ionicons name="cloud-download-outline" size={28} color="#fff" />
          </View>

          <Text variant="title" style={{ textAlign: "center", marginTop: 8 }}>
            New Update Available!
          </Text>
          <Text variant="small" muted style={{ textAlign: "center" }}>
            Version {updateInfo.version} ({updateInfo.apk_size_mb} MB)
          </Text>

          <View style={[styles.notesBox, { backgroundColor: c.bg, borderColor: c.border }]}>
            <Text variant="small" style={{ fontWeight: "700", marginBottom: 2 }}>
              What's New:
            </Text>
            <Text variant="small" muted>
              {updateInfo.release_notes || "Performance upgrades, live pooled batch runner tracking, and new store discounts."}
            </Text>
          </View>

          <View style={{ gap: 8, marginTop: 6 }}>
            <Button
              title={isDownloading ? "Opening Download..." : `Download & Update (${updateInfo.apk_size_mb} MB)`}
              disabled={isDownloading}
              onPress={handleUpdate}
            />

            {!isMandatory && (
              <Pressable
                onPress={() => setModalVisible(false)}
                style={styles.laterBtn}
              >
                <Text variant="small" muted style={{ fontWeight: "600" }}>
                  Remind Me Later
                </Text>
              </Pressable>
            )}
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.65)",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  modalCard: {
    width: "100%",
    maxWidth: 380,
    borderRadius: 18,
    borderWidth: 1,
    padding: 20,
    gap: 8,
  },
  iconCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
  },
  notesBox: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    marginVertical: 4,
  },
  laterBtn: {
    alignItems: "center",
    paddingVertical: 8,
  },
});

