import { Report, ReportId } from "./Report";

describe("Report Entity", () => {
  it("should create a valid report", () => {
    const id = new ReportId(1);
    const title = "My Report";
    const createdAt = new Date("2026-04-08T10:00:00Z");
    const startDate = new Date("2026-04-01T10:00:00Z");
    const endDate = new Date("2026-04-07T10:00:00Z");
    const transcriptionCount = 5;
    const downloadUrl = "http://localhost/report.pdf";

    const report = new Report(
      id,
      title,
      createdAt,
      startDate,
      endDate,
      transcriptionCount,
      downloadUrl
    );

    expect(report.id.value).toBe(1);
    expect(report.title).toBe("My Report");
    expect(report.createdAt).toBe(createdAt);
    expect(report.startDate).toBe(startDate);
    expect(report.endDate).toBe(endDate);
    expect(report.transcriptionCount).toBe(5);
    expect(report.downloadUrl).toBe(downloadUrl);
  });

  it("should not allow end date before start date", () => {
    const id = new ReportId(1);
    const title = "Invalid Report";
    const createdAt = new Date();
    const startDate = new Date("2026-04-08T10:00:00Z");
    const endDate = new Date("2026-04-01T10:00:00Z");

    expect(() => {
      new Report(id, title, createdAt, startDate, endDate, 0, "");
    }).toThrow("End date cannot be before start date");
  });
});