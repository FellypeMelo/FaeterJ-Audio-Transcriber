import { UploadAudioUseCase } from "./UploadAudioUseCase";
import { IAudioRepository, AudioUploadResult } from "../domain/interfaces/IAudioRepository";

class MockAudioRepository implements IAudioRepository {
  async uploadAudio(filePath: string, durationSeconds: number, priority: number): Promise<AudioUploadResult> {
    return { audioId: "123", queuePosition: 1 };
  }
  async getHistory() { return []; }
  async checkTranscriptionStatus() { return { status: "completed" as const }; }
  async getQueueStatus() { return { queue_size: 0, active_jobs: 0, is_running: true, pending_jobs: [] }; }
}

describe("UploadAudioUseCase", () => {
  it("should successfully upload audio", async () => {
    const repo = new MockAudioRepository();
    const useCase = new UploadAudioUseCase(repo);

    const result = await useCase.execute("file.wav", 60, 5);

    expect(result.audioId).toBe("123");
    expect(result.queuePosition).toBe(1);
  });
});