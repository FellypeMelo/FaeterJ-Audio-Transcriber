export interface AudioRecordingResult {
  filePath: string;
  durationSeconds: number;
}

export interface IAudioRecorder {
  startRecording(): Promise<void>;
  pauseRecording(): Promise<void>;
  resumeRecording(): Promise<void>;
  stopRecording(): Promise<AudioRecordingResult | null>;
  dispose(): Promise<void>;
}