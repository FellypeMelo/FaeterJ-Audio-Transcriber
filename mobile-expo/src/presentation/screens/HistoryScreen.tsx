import React, { useEffect } from "react";
import { View, Text, FlatList, StyleSheet, RefreshControl, TouchableOpacity } from "react-native";
import * as Clipboard from "expo-clipboard";
import * as Sharing from "expo-sharing";
import { useAudioStore } from "../store/useAudioStore";

export function HistoryScreen() {
  const { transcriptions, error, fetchHistory } = useAudioStore();
  const [refreshing, setRefreshing] = React.useState(false);

  useEffect(() => {
    fetchHistory();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchHistory();
    setRefreshing(false);
  };

  const handleCopy = async (text: string) => {
    await Clipboard.setStringAsync(text);
    alert("Copied to clipboard");
  };

  const handleShare = async (text: string) => {
    try {
      await Sharing.shareAsync("", { dialogTitle: "Transcription", message: text } as any);
    } catch (e) {
      alert("Sharing not available");
    }
  };

  return (
    <View style={styles.container}>
      {error && <Text style={styles.error}>Error: {error}</Text>}
      <FlatList
        data={transcriptions}
        keyExtractor={(item) => item.id.value.toString()}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListEmptyComponent={<Text style={styles.empty}>No transcriptions yet</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title} numberOfLines={2}>{item.text}</Text>
            <View style={styles.meta}>
              <Text style={styles.date}>{item.createdAt.toLocaleString()}</Text>
              {item.language && <Text style={styles.badge}>{item.language}</Text>}
            </View>
            <View style={styles.actions}>
              <TouchableOpacity onPress={() => handleCopy(item.text)}>
                <Text style={styles.actionText}>Copy</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => handleShare(item.text)}>
                <Text style={styles.actionText}>Share</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f5f5f5" },
  error: { color: "red", marginBottom: 10 },
  empty: { textAlign: "center", marginTop: 50, color: "gray" },
  card: { backgroundColor: "white", padding: 16, borderRadius: 8, marginBottom: 12, elevation: 2 },
  title: { fontSize: 16, fontWeight: "500", marginBottom: 8 },
  meta: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  date: { color: "gray", fontSize: 12, flex: 1 },
  badge: { backgroundColor: "#e0e0e0", paddingHorizontal: 8, paddingVertical: 2, borderRadius: 12, fontSize: 10 },
  actions: { flexDirection: "row", justifyContent: "flex-end" },
  actionText: { color: "blue", marginLeft: 16, fontWeight: "bold" }
});