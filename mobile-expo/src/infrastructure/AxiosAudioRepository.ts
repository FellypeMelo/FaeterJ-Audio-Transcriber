import axios from "axios";
import { IAudioRepository, AudioUploadResult, AudioStatusResult, QueueStatusResult } from "../domain/interfaces/IAudioRepository";
import { Transcription, TranscriptionId } from "../domain/entities/Transcription";
import { ISettingsRepository } from "../domain/interfaces/ISettingsRepository";

export class AxiosAudioRepository implements IAudioRepository {
  constructor(private readonly settingsRepo: ISettingsRepository) {}

  private async getClient() {
    const settings = await this.settingsRepo.getSettings();
    return axios.create({ baseURL: settings.serverUrl });
  }

  async uploadAudio(filePath: string, durationSeconds: number, priority: number): Promise<AudioUploadResult> {
    const client = await this.getClient();
    const deviceId = await this.settingsRepo.getDeviceId();
    const settings = await this.settingsRepo.getSettings();

    const formData = new FormData();
    formData.append("file", { uri: filePath, name: "audio.wav", type: "audio/wav" } as any);
    formData.append("device_id", deviceId);
    formData.append("device_name", settings.deviceName);
    formData.append("researcher_id", settings.researcherId);
    formData.append("priority", priority.toString());

    const response = await client.post("/api/v1/audio/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    return {
      audioId: response.data.audio_id.toString(),
      queuePosition: response.data.queue_position,
    };
  }

  async getHistory(): Promise<Transcription[]> {
    const client = await this.getClient();
    const deviceId = await this.settingsRepo.getDeviceId();
    
    const response = await client.get(`/api/v1/audio/history/${deviceId}`);
    const data = response.data.transcriptions || [];
    
    return data.map((json: any) => new Transcription(
      new TranscriptionId(json.id),
      json.audio_id,
      json.text,
      json.language,
      new Date(json.created_at),
      json.processing_time_ms
    ));
  }

  async checkTranscriptionStatus(audioId: string): Promise<AudioStatusResult> {
    const client = await this.getClient();
    const response = await client.get(`/api/v1/audio/status/${audioId}`);
    return {
      status: response.data.status,
      transcription: response.data.transcription,
    };
  }

  async getQueueStatus(): Promise<QueueStatusResult> {
    const client = await this.getClient();
    const response = await client.get("/api/v1/audio/queue/status");
    return response.data;
  }
}