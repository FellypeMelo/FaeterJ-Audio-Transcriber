import { Transcription, TranscriptionId } from "./Transcription";

describe("Transcription Entity", () => {
  it("should create a valid transcription", () => {
    const id = new TranscriptionId(1);
    const audioId = 123;
    const text = "Hello world";
    const language = "en";
    const createdAt = new Date();
    const processingTimeMs = 500;

    const transcription = new Transcription(id, audioId, text, language, createdAt, processingTimeMs);

    expect(transcription.id.value).toBe(1);
    expect(transcription.audioId).toBe(123);
    expect(transcription.text).toBe("Hello world");
    expect(transcription.language).toBe("en");
    expect(transcription.createdAt).toBe(createdAt);
    expect(transcription.processingTimeMs).toBe(500);
  });

  it("should enforce text is not empty", () => {
    expect(() => {
      new Transcription(new TranscriptionId(2), 124, "", null, new Date(), null);
    }).toThrow("Transcription text cannot be empty");
  });
});