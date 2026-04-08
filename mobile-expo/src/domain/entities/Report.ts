export class ReportId {
  constructor(public readonly value: number) {}
}

export class Report {
  constructor(
    public readonly id: ReportId,
    public readonly title: string,
    public readonly createdAt: Date,
    public readonly startDate: Date | null,
    public readonly endDate: Date | null,
    public readonly transcriptionCount: number,
    public readonly downloadUrl: string
  ) {
    if (startDate && endDate && endDate < startDate) {
      throw new Error("End date cannot be before start date");
    }
  }
}