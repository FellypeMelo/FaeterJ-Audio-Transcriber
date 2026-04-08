import React, { useState } from "react";
import { View, Text, Switch, StyleSheet, ScrollView, TouchableOpacity, TextInput } from "react-native";
import { useSettingsStore } from "../store/useSettingsStore";
import { DeviceSettings } from "../../domain/entities/DeviceSettings";
import { MDNSDiscoveryService } from "../../infrastructure/MDNSDiscoveryService";

const discoveryService = new MDNSDiscoveryService();

export function SettingsScreen() {
  const { settings, deviceId, updateSettings, clearCache } = useSettingsStore();
  const [urlInput, setUrlInput] = useState(settings?.serverUrl || "");
  const [nameInput, setNameInput] = useState(settings?.deviceName || "");
  const [resInput, setResInput] = useState(settings?.researcherId || "");

  const handleSaveSettings = async () => {
    if (!settings) return;
    try {
      const newSettings = new DeviceSettings(
        urlInput,
        nameInput,
        resInput,
        settings.isDarkMode,
        settings.autoUpload,
        settings.compressAudio
      );
      await updateSettings(newSettings);
    } catch (e: any) {
      alert(e.message);
    }
  };

  const toggleSwitch = async (key: keyof DeviceSettings, value: boolean) => {
    if (!settings) return;
    const newSettings = new DeviceSettings(
      settings.serverUrl,
      settings.deviceName,
      settings.researcherId,
      key === "isDarkMode" ? value : settings.isDarkMode,
      key === "autoUpload" ? value : settings.autoUpload,
      key === "compressAudio" ? value : settings.compressAudio
    );
    await updateSettings(newSettings);
  };

  const handleDiscover = async () => {
    await discoveryService.startDiscovery();
    discoveryService.onServerDiscovered((servers) => {
      if (servers.length > 0) {
        setUrlInput(servers[0].url);
        discoveryService.stopDiscovery();
        handleSaveSettings();
      }
    });
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.sectionTitle}>SERVER & IDENTITY</Text>
      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.label}>Server URL</Text>
          <TouchableOpacity onPress={handleDiscover}>
            <Text style={styles.discoverText}>Discover Server</Text>
          </TouchableOpacity>
        </View>
        <TextInput
          style={styles.input}
          value={urlInput}
          onChangeText={setUrlInput}
          onBlur={handleSaveSettings}
          autoCapitalize="none"
          keyboardType="url"
        />

        <Text style={styles.label}>Device Name</Text>
        <TextInput
          style={styles.input}
          value={nameInput}
          onChangeText={setNameInput}
          onBlur={handleSaveSettings}
        />

        <Text style={styles.label}>Researcher ID</Text>
        <TextInput
          style={styles.input}
          value={resInput}
          onChangeText={setResInput}
          onBlur={handleSaveSettings}
        />
        
        <View style={styles.row}>
          <Text style={styles.label}>Device ID</Text>
          <Text style={styles.value} selectable>{deviceId}</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>PREFERENCES</Text>
      <View style={styles.card}>
        <View style={styles.row}>
          <View>
            <Text style={styles.label}>Auto Upload</Text>
            <Text style={styles.subtitle}>Automatically upload after recording</Text>
          </View>
          <Switch value={settings?.autoUpload} onValueChange={(v) => toggleSwitch("autoUpload", v)} />
        </View>
        <View style={styles.row}>
          <View>
            <Text style={styles.label}>Compress Audio</Text>
            <Text style={styles.subtitle}>Reduce audio size before upload</Text>
          </View>
          <Switch value={settings?.compressAudio} onValueChange={(v) => toggleSwitch("compressAudio", v)} />
        </View>
        <View style={styles.row}>
          <View>
            <Text style={styles.label}>Dark Mode</Text>
          </View>
          <Switch value={settings?.isDarkMode} onValueChange={(v) => toggleSwitch("isDarkMode", v)} />
        </View>
      </View>

      <Text style={styles.sectionTitle}>STORAGE</Text>
      <View style={styles.card}>
        <TouchableOpacity style={styles.row} onPress={clearCache}>
          <View>
            <Text style={styles.label}>Clear Cache</Text>
            <Text style={styles.subtitle}>Remove temporary files</Text>
          </View>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f5f5f5" },
  sectionTitle: { fontSize: 12, fontWeight: "bold", color: "blue", marginTop: 16, marginBottom: 8, marginLeft: 8 },
  card: { backgroundColor: "white", borderRadius: 8, padding: 16, elevation: 1 },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 8 },
  label: { fontSize: 16, fontWeight: "500" },
  subtitle: { fontSize: 12, color: "gray", marginTop: 4 },
  value: { fontSize: 14, color: "gray" },
  input: { borderWidth: 1, borderColor: "#e0e0e0", borderRadius: 4, padding: 8, marginTop: 8, marginBottom: 16, fontSize: 16 },
  discoverText: { color: "blue", fontSize: 14 }
});