import { IAudioRepository, AudioUploadResult } from "../domain/interfaces/IAudioRepository";

export class UploadAudioUseCase {
  constructor(private readonly audioRepository: IAudioRepository) {}

  async execute(filePath: string, durationSeconds: number, priority: number = 5): Promise<AudioUploadResult> {
    if (durationSeconds <= 0) {
      throw new Error("Duration must be greater than 0");
    }

    return this.audioRepository.uploadAudio(filePath, durationSeconds, priority);
  }
}