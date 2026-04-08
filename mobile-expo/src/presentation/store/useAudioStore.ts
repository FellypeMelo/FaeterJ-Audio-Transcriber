import { create } from "zustand";
import { Transcription } from "../../domain/entities/Transcription";
import { QueueStatusResult } from "../../domain/interfaces/IAudioRepository";
import { AxiosAudioRepository } from "../../infrastructure/AxiosAudioRepository";
import { AsyncStorageSettingsRepository } from "../../infrastructure/AsyncStorageSettingsRepository";
import { UploadAudioUseCase } from "../../usecases/UploadAudioUseCase";
import { GetTranscriptionsUseCase } from "../../usecases/GetTranscriptionsUseCase";
import { CheckQueueStatusUseCase } from "../../usecases/CheckQueueStatusUseCase";

interface AudioState {
  isRecording: boolean;
  isPaused: boolean;
  isUploading: boolean;
  transcriptions: Transcription[];
  queueStatus: QueueStatusResult | null;
  error: string | null;
  setRecordingState: (isRecording: boolean, isPaused: boolean) => void;
  uploadAudio: (filePath: string, duration: number, priority?: number) => Promise<void>;
  fetchHistory: () => Promise<void>;
  fetchQueueStatus: () => Promise<void>;
}

const settingsRepo = new AsyncStorageSettingsRepository();
const audioRepo = new AxiosAudioRepository(settingsRepo);

const uploadUseCase = new UploadAudioUseCase(audioRepo);
const getHistoryUseCase = new GetTranscriptionsUseCase(audioRepo);
const queueUseCase = new CheckQueueStatusUseCase(audioRepo);

export const useAudioStore = create<AudioState>((set) => ({
  isRecording: false,
  isPaused: false,
  isUploading: false,
  transcriptions: [],
  queueStatus: null,
  error: null,
  setRecordingState: (isRecording, isPaused) => set({ isRecording, isPaused }),
  uploadAudio: async (filePath, duration, priority = 5) => {
    set({ isUploading: true, error: null });
    try {
      await uploadUseCase.execute(filePath, duration, priority);
      // In real scenario, start polling or handle notifications
      set({ isUploading: false });
    } catch (e: any) {
      set({ error: e.message, isUploading: false });
    }
  },
  fetchHistory: async () => {
    try {
      const history = await getHistoryUseCase.execute();
      set({ transcriptions: history, error: null });
    } catch (e: any) {
      set({ error: e.message });
    }
  },
  fetchQueueStatus: async () => {
    try {
      const status = await queueUseCase.execute();
      set({ queueStatus: status, error: null });
    } catch (e: any) {
      set({ error: e.message });
    }
  }
}));