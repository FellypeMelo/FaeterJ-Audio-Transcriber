import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet, RefreshControl } from "react-native";
import { useAudioStore } from "../store/useAudioStore";

export function QueueScreen() {
  const { queueStatus, error, fetchQueueStatus } = useAudioStore();
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchQueueStatus();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchQueueStatus();
    setRefreshing(false);
  };

  return (
    <View style={styles.container}>
      {error && <Text style={styles.error}>Error: {error}</Text>}
      
      <View style={styles.summaryCard}>
        <View style={styles.summaryItem}>
          <Text style={[styles.summaryValue, { color: "blue" }]}>{queueStatus?.active_jobs || 0}</Text>
          <Text style={styles.summaryLabel}>Active</Text>
        </View>
        <View style={styles.summaryItem}>
          <Text style={[styles.summaryValue, { color: "orange" }]}>{queueStatus?.pending_jobs.length || 0}</Text>
          <Text style={styles.summaryLabel}>Pending</Text>
        </View>
      </View>

      <Text style={styles.header}>Pending Jobs</Text>
      
      <FlatList
        data={queueStatus?.pending_jobs || []}
        keyExtractor={(item) => item.id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListEmptyComponent={<Text style={styles.empty}>No pending jobs in queue</Text>}
        renderItem={({ item }) => (
          <View style={styles.jobCard}>
            <View style={[styles.priorityBadge, { backgroundColor: item.priority <= 3 ? "red" : item.priority <= 6 ? "orange" : "green" }]}>
              <Text style={styles.priorityText}>{item.priority}</Text>
            </View>
            <View style={styles.jobInfo}>
              <Text style={styles.jobTitle}>{item.device_name}</Text>
              <Text style={styles.jobId}>ID: {item.id}</Text>
            </View>
            <Text style={styles.jobPriority}>Priority: {item.priority}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f5f5f5" },
  error: { color: "red", marginBottom: 10 },
  summaryCard: { flexDirection: "row", justifyContent: "space-around", backgroundColor: "white", padding: 16, borderRadius: 8, elevation: 2, marginBottom: 24 },
  summaryItem: { alignItems: "center" },
  summaryValue: { fontSize: 24, fontWeight: "bold" },
  summaryLabel: { fontSize: 12, color: "gray" },
  header: { fontSize: 18, fontWeight: "bold", marginBottom: 8 },
  empty: { textAlign: "center", paddingVertical: 32, color: "gray" },
  jobCard: { flexDirection: "row", alignItems: "center", backgroundColor: "white", padding: 16, borderRadius: 8, marginBottom: 8, elevation: 1 },
  priorityBadge: { width: 40, height: 40, borderRadius: 20, justifyContent: "center", alignItems: "center", marginRight: 16 },
  priorityText: { color: "white", fontWeight: "bold" },
  jobInfo: { flex: 1 },
  jobTitle: { fontSize: 16 },
  jobId: { fontSize: 12, color: "gray" },
  jobPriority: { fontSize: 14 }
});