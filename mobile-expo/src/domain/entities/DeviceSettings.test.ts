import { DeviceSettings } from "./DeviceSettings";

describe("DeviceSettings Entity", () => {
  it("should create valid device settings", () => {
    const settings = new DeviceSettings(
      "http://192.168.0.171:8001",
      "Test Device",
      "RES-123",
      true,
      false,
      true
    );

    expect(settings.serverUrl).toBe("http://192.168.0.171:8001");
    expect(settings.deviceName).toBe("Test Device");
    expect(settings.researcherId).toBe("RES-123");
    expect(settings.isDarkMode).toBe(true);
    expect(settings.autoUpload).toBe(false);
    expect(settings.compressAudio).toBe(true);
  });

  it("should validate server URL", () => {
    expect(() => {
      new DeviceSettings("invalid-url", "Dev", "Res", false, true, true);
    }).toThrow("Invalid server URL");
  });
});