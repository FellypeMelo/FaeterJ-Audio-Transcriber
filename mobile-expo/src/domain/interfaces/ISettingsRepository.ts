import { DeviceSettings } from "../entities/DeviceSettings";

export interface ISettingsRepository {
  getSettings(): Promise<DeviceSettings>;
  saveSettings(settings: DeviceSettings): Promise<void>;
  getDeviceId(): Promise<string>;
  getCacheSizeMb(): Promise<number>;
  clearCache(): Promise<void>;
}