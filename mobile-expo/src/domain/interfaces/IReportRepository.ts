import { Report } from "../entities/Report";

export interface IReportRepository {
  generateReport(startDate: Date, endDate: Date): Promise<{ downloadUrl: string; transcriptionCount: number }>;
  getReports(): Promise<Report[]>;
  downloadReport(url: string, destinationPath: string): Promise<void>;
}