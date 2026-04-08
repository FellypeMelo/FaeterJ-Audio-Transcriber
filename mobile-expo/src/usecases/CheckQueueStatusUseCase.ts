import { IAudioRepository, QueueStatusResult } from "../domain/interfaces/IAudioRepository";

export class CheckQueueStatusUseCase {
  constructor(private readonly audioRepository: IAudioRepository) {}

  async execute(): Promise<QueueStatusResult> {
    return this.audioRepository.getQueueStatus();
  }
}