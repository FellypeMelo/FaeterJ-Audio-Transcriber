export class DeviceSettings {
  constructor(
    public readonly serverUrl: string,
    public readonly deviceName: string,
    public readonly researcherId: string,
    public readonly isDarkMode: boolean,
    public readonly autoUpload: boolean,
    public readonly compressAudio: boolean
  ) {
    if (!this.isValidUrl(serverUrl)) {
      throw new Error("Invalid server URL");
    }
  }

  private isValidUrl(url: string): boolean {
    try {
      new URL(url);
      return true;
    } catch (_) {
      return false;
    }
  }
}