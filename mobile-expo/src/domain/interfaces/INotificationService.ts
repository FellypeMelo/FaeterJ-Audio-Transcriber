export interface INotificationService {
  init(): Promise<void>;
  showTranscriptionComplete(audioId: string, text: string): Promise<void>;
}