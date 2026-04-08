import AsyncStorage from "@react-native-async-storage/async-storage";
import { v4 as uuidv4 } from "uuid";
import * as FileSystem from "expo-file-system";
import { DeviceSettings } from "../domain/entities/DeviceSettings";
import { ISettingsRepository } from "../domain/interfaces/ISettingsRepository";

const KEYS = {
  SERVER_URL: "server_url",
  DEVICE_NAME: "device_name",
  RESEARCHER_ID: "researcher_id",
  DARK_MODE: "dark_mode",
  AUTO_UPLOAD: "auto_upload",
  COMPRESS_AUDIO: "compress_audio",
  DEVICE_ID: "device_id",
};

export class AsyncStorageSettingsRepository implements ISettingsRepository {
  async getSettings(): Promise<DeviceSettings> {
    const serverUrl = await AsyncStorage.getItem(KEYS.SERVER_URL) ?? "http://192.168.0.171:8001";
    const deviceName = await AsyncStorage.getItem(KEYS.DEVICE_NAME) ?? "Unknown Device";
    const researcherId = await AsyncStorage.getItem(KEYS.RESEARCHER_ID) ?? "N/A";
    const isDarkModeStr = await AsyncStorage.getItem(KEYS.DARK_MODE);
    const autoUploadStr = await AsyncStorage.getItem(KEYS.AUTO_UPLOAD);
    const compressAudioStr = await AsyncStorage.getItem(KEYS.COMPRESS_AUDIO);

    const isDarkMode = isDarkModeStr ? isDarkModeStr === "true" : false;
    const autoUpload = autoUploadStr ? autoUploadStr === "true" : true;
    const compressAudio = compressAudioStr ? compressAudioStr === "true" : true;

    return new DeviceSettings(
      serverUrl,
      deviceName,
      researcherId,
      isDarkMode,
      autoUpload,
      compressAudio
    );
  }

  async saveSettings(settings: DeviceSettings): Promise<void> {
    await AsyncStorage.setItem(KEYS.SERVER_URL, settings.serverUrl);
    await AsyncStorage.setItem(KEYS.DEVICE_NAME, settings.deviceName);
    await AsyncStorage.setItem(KEYS.RESEARCHER_ID, settings.researcherId);
    await AsyncStorage.setItem(KEYS.DARK_MODE, settings.isDarkMode ? "true" : "false");
    await AsyncStorage.setItem(KEYS.AUTO_UPLOAD, settings.autoUpload ? "true" : "false");
    await AsyncStorage.setItem(KEYS.COMPRESS_AUDIO, settings.compressAudio ? "true" : "false");
  }

  async getDeviceId(): Promise<string> {
    let deviceId = await AsyncStorage.getItem(KEYS.DEVICE_ID);
    if (!deviceId) {
      deviceId = uuidv4();
      await AsyncStorage.setItem(KEYS.DEVICE_ID, deviceId);
    }
    return deviceId;
  }

  async getCacheSizeMb(): Promise<number> {
    try {
      const cacheDir = (FileSystem as any).cacheDirectory;
      if (!cacheDir) return 0;
      
      const info = await FileSystem.getInfoAsync(cacheDir);
      if (!info.exists) return 0;

      // getInfoAsync doesn't recursively sum size by default in some versions, 
      // but we'll use it as a best effort.
      return (info as any).size ? (info as any).size / (1024 * 1024) : 0;
    } catch (e) {
      return 0;
    }
  }

  async clearCache(): Promise<void> {
    try {
      const cacheDir = (FileSystem as any).cacheDirectory;
      if (!cacheDir) return;
      
      const files = await FileSystem.readDirectoryAsync(cacheDir);
      for (const file of files) {
        await FileSystem.deleteAsync(`${cacheDir}${file}`, { idempotent: true });
      }
    } catch (e) {
      console.error("Failed to clear cache", e);
    }
  }
}