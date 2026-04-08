import { IAudioRepository } from "../domain/interfaces/IAudioRepository";
import { Transcription } from "../domain/entities/Transcription";

export class GetTranscriptionsUseCase {
  constructor(private readonly audioRepository: IAudioRepository) {}

  async execute(): Promise<Transcription[]> {
    return this.audioRepository.getHistory();
  }
}