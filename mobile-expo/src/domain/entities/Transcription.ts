export class TranscriptionId {
  constructor(public readonly value: number) {}
}

export class Transcription {
  constructor(
    public readonly id: TranscriptionId,
    public readonly audioId: number,
    public readonly text: string,
    public readonly language: string | null,
    public readonly createdAt: Date,
    public readonly processingTimeMs: number | null
  ) {
    if (text.trim().length === 0) {
      throw new Error("Transcription text cannot be empty");
    }
  }
}