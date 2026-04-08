import { Transcription } from "../entities/Transcription";

export interface AudioUploadResult {
  audioId: string;
  queuePosition: number;
}

export interface AudioStatusResult {
  status: "pending" | "processing" | "completed" | "failed";
  transcription?: string;
}

export interface QueueStatusResult {
  queue_size: number;
  active_jobs: number;
  is_running: boolean;
  pending_jobs: Array<{
    id: string;
    device_name: string;
    priority: number;
    timestamp: string;
  }>;
}

export interface IAudioRepository {
  uploadAudio(filePath: string, durationSeconds: number, priority: number): Promise<AudioUploadResult>;
  getHistory(): Promise<Transcription[]>;
  checkTranscriptionStatus(audioId: string): Promise<AudioStatusResult>;
  getQueueStatus(): Promise<QueueStatusResult>;
}