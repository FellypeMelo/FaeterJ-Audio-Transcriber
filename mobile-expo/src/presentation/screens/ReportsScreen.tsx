import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet, TouchableOpacity, ActivityIndicator, Platform } from "react-native";
import { useReportStore } from "../store/useReportStore";
import * as FileSystem from "expo-file-system";
import * as Sharing from "expo-sharing";
import DateTimePicker from "@react-native-community/datetimepicker";

export function ReportsScreen() {
  const { reports, isGenerating, isLoading, error, fetchReports, generateReport, downloadReport } = useReportStore();
  const [startDate, setStartDate] = useState(new Date(Date.now() - 7 * 24 * 60 * 60 * 1000));
  const [endDate, setEndDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState<"start" | "end" | null>(null);

  useEffect(() => {
    fetchReports();
  }, []);

  const handleGenerate = async () => {
    await generateReport(startDate, endDate);
    alert("Report generated successfully");
  };

  const onDateChange = (event: any, selectedDate?: Date) => {
    setShowPicker(null);
    if (selectedDate) {
      if (showPicker === "start") setStartDate(selectedDate);
      else setEndDate(selectedDate);
    }
  };

  const handleDownload = async (url: string, title: string) => {
    try {
      const destination = `${(FileSystem as any).documentDirectory}report_${title.replace(/ /g, "_")}.pdf`;
      await downloadReport(url, destination);
      
      const canShare = await Sharing.isAvailableAsync();
      if (canShare) {
        await Sharing.shareAsync(destination);
      } else {
        alert("Downloaded to " + destination);
      }
    } catch (e) {
      alert("Failed to download report");
    }
  };

  return (
    <View style={styles.container}>
      {error && <Text style={styles.error}>Error: {error}</Text>}
      
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Generate New Report</Text>
        
        <View style={styles.dateRow}>
          <TouchableOpacity onPress={() => setShowPicker("start")} style={styles.dateBtn}>
            <Text style={styles.dateLabel}>Start Date</Text>
            <Text>{startDate.toLocaleDateString()}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setShowPicker("end")} style={styles.dateBtn}>
            <Text style={styles.dateLabel}>End Date</Text>
            <Text>{endDate.toLocaleDateString()}</Text>
          </TouchableOpacity>
        </View>

        {showPicker && (
          <DateTimePicker
            value={showPicker === "start" ? startDate : endDate}
            mode="date"
            onChange={onDateChange}
          />
        )}
        
        <TouchableOpacity 
          style={styles.generateBtn} 
          onPress={handleGenerate}
          disabled={isGenerating}
        >
          {isGenerating ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text style={styles.btnText}>Generate PDF Report</Text>
          )}
        </TouchableOpacity>
      </View>

      <View style={styles.headerRow}>
        <Text style={styles.header}>Your Reports</Text>
        <TouchableOpacity onPress={fetchReports}>
          <Text style={styles.refreshText}>Refresh</Text>
        </TouchableOpacity>
      </View>
      
      {isLoading ? (
        <ActivityIndicator size="large" />
      ) : (
        <FlatList
          data={reports}
          keyExtractor={(item) => item.id.value.toString()}
          ListEmptyComponent={<Text style={styles.empty}>No reports yet</Text>}
          renderItem={({ item }) => (
            <View style={styles.reportCard}>
              <View style={styles.reportInfo}>
                <Text style={styles.reportTitle}>{item.title}</Text>
                <Text style={styles.reportMeta}>
                  {item.createdAt.toLocaleDateString()} • {item.transcriptionCount} items
                </Text>
              </View>
              <TouchableOpacity onPress={() => handleDownload(item.downloadUrl, item.title)}>
                <Text style={styles.downloadText}>Download</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f5f5f5" },
  error: { color: "red", marginBottom: 10 },
  card: { backgroundColor: "white", padding: 16, borderRadius: 8, elevation: 2, marginBottom: 24 },
  cardTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 16 },
  dateRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 20 },
  dateBtn: { flex: 1, padding: 10, borderWidth: 1, borderColor: "#e0e0e0", borderRadius: 8, marginHorizontal: 4, alignItems: "center" },
  dateLabel: { fontSize: 10, color: "gray", marginBottom: 4 },
  generateBtn: { backgroundColor: "blue", padding: 12, borderRadius: 8, alignItems: "center" },
  btnText: { color: "white", fontWeight: "bold" },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 8 },
  header: { fontSize: 18, fontWeight: "bold" },
  refreshText: { color: "blue" },
  empty: { textAlign: "center", paddingVertical: 32, color: "gray" },
  reportCard: { flexDirection: "row", alignItems: "center", backgroundColor: "white", padding: 16, borderRadius: 8, marginBottom: 8, elevation: 1 },
  reportInfo: { flex: 1 },
  reportTitle: { fontSize: 16 },
  reportMeta: { fontSize: 12, color: "gray" },
  downloadText: { color: "blue", fontWeight: "bold" }
});