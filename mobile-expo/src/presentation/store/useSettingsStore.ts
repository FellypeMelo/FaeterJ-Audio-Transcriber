import { create } from "zustand";
import { DeviceSettings } from "../../domain/entities/DeviceSettings";
import { AsyncStorageSettingsRepository } from "../../infrastructure/AsyncStorageSettingsRepository";

interface SettingsState {
  settings: DeviceSettings | null;
  deviceId: string | null;
  isLoading: boolean;
  loadSettings: () => Promise<void>;
  updateSettings: (newSettings: DeviceSettings) => Promise<void>;
  clearCache: () => Promise<void>;
}

const repo = new AsyncStorageSettingsRepository();

export const useSettingsStore = create<SettingsState>((set) => ({
  settings: null,
  deviceId: null,
  isLoading: true,
  loadSettings: async () => {
    set({ isLoading: true });
    const settings = await repo.getSettings();
    const deviceId = await repo.getDeviceId();
    set({ settings, deviceId, isLoading: false });
  },
  updateSettings: async (newSettings: DeviceSettings) => {
    await repo.saveSettings(newSettings);
    set({ settings: newSettings });
  },
  clearCache: async () => {
    await repo.clearCache();
  }
}));