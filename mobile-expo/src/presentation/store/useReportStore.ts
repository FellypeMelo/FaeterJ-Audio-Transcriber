import { create } from "zustand";
import { Report } from "../../domain/entities/Report";
import { AxiosReportRepository } from "../../infrastructure/AxiosReportRepository";
import { AsyncStorageSettingsRepository } from "../../infrastructure/AsyncStorageSettingsRepository";
import { GenerateReportUseCase } from "../../usecases/GenerateReportUseCase";

interface ReportState {
  reports: Report[];
  isGenerating: boolean;
  isLoading: boolean;
  error: string | null;
  fetchReports: () => Promise<void>;
  generateReport: (start: Date, end: Date) => Promise<void>;
  downloadReport: (url: string, destination: string) => Promise<void>;
}

const settingsRepo = new AsyncStorageSettingsRepository();
const reportRepo = new AxiosReportRepository(settingsRepo);
const generateUseCase = new GenerateReportUseCase(reportRepo);

export const useReportStore = create<ReportState>((set) => ({
  reports: [],
  isGenerating: false,
  isLoading: false,
  error: null,
  fetchReports: async () => {
    set({ isLoading: true, error: null });
    try {
      const reports = await reportRepo.getReports();
      set({ reports, isLoading: false });
    } catch (e: any) {
      set({ error: e.message, isLoading: false });
    }
  },
  generateReport: async (start: Date, end: Date) => {
    set({ isGenerating: true, error: null });
    try {
      await generateUseCase.execute(start, end);
      const reports = await reportRepo.getReports();
      set({ reports, isGenerating: false });
    } catch (e: any) {
      set({ error: e.message, isGenerating: false });
    }
  },
  downloadReport: async (url: string, destination: string) => {
    try {
      await reportRepo.downloadReport(url, destination);
    } catch (e: any) {
      set({ error: e.message });
    }
  }
}));