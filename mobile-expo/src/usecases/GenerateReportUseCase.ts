import { IReportRepository } from "../domain/interfaces/IReportRepository";

export class GenerateReportUseCase {
  constructor(private readonly reportRepository: IReportRepository) {}

  async execute(startDate: Date, endDate: Date): Promise<{ downloadUrl: string; transcriptionCount: number }> {
    if (endDate < startDate) {
      throw new Error("End date cannot be before start date");
    }
    return this.reportRepository.generateReport(startDate, endDate);
  }
}