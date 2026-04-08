import axios from "axios";
import * as FileSystem from "expo-file-system";
import { IReportRepository } from "../domain/interfaces/IReportRepository";
import { Report, ReportId } from "../domain/entities/Report";
import { ISettingsRepository } from "../domain/interfaces/ISettingsRepository";

export class AxiosReportRepository implements IReportRepository {
  constructor(private readonly settingsRepo: ISettingsRepository) {}

  private async getClient() {
    const settings = await this.settingsRepo.getSettings();
    return axios.create({ baseURL: settings.serverUrl });
  }

  async generateReport(startDate: Date, endDate: Date): Promise<{ downloadUrl: string; transcriptionCount: number }> {
    const client = await this.getClient();
    const deviceId = await this.settingsRepo.getDeviceId();

    const response = await client.post(`/api/v1/reports/generate/${deviceId}`, null, {
      params: {
        start_date: startDate.toISOString(),
        end_date: endDate.toISOString(),
      },
    });

    return {
      downloadUrl: response.data.download_url,
      transcriptionCount: response.data.transcription_count,
    };
  }

  async getReports(): Promise<Report[]> {
    const client = await this.getClient();
    const deviceId = await this.settingsRepo.getDeviceId();

    const response = await client.get(`/api/v1/reports/list/${deviceId}`);
    const data = response.data.reports || [];

    return data.map((json: any) => new Report(
      new ReportId(json.id),
      json.title,
      new Date(json.created_at),
      json.start_date ? new Date(json.start_date) : null,
      json.end_date ? new Date(json.end_date) : null,
      json.transcription_count,
      json.download_url
    ));
  }

  async downloadReport(url: string, destinationPath: string): Promise<void> {
    const { uri } = await FileSystem.downloadAsync(url, destinationPath);
    if (!uri) throw new Error("Failed to download report");
  }
}