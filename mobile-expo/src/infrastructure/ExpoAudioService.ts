import { Audio } from "expo-av";
import { IAudioRecorder, AudioRecordingResult } from "../domain/interfaces/IAudioRecorder";

export class ExpoAudioService implements IAudioRecorder {
  private recording: Audio.Recording | null = null;
  private durationMillis: number = 0;

  async startRecording(): Promise<void> {
    try {
      const permission = await Audio.requestPermissionsAsync();
      if (permission.status !== "granted") {
        throw new Error("Microphone permission not granted");
      }

      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      const { recording } = await Audio.Recording.createAsync({
        isMeteringEnabled: true,
        android: {
          extension: ".wav",
          outputFormat: Audio.AndroidOutputFormat.DEFAULT,
          audioEncoder: Audio.AndroidAudioEncoder.DEFAULT,
          sampleRate: 16000,
          numberOfChannels: 1,
          bitRate: 128000,
        },
        ios: {
          extension: ".wav",
          audioQuality: Audio.IOSAudioQuality.HIGH,
          sampleRate: 16000,
          numberOfChannels: 1,
          bitRate: 128000,
          linearPCMBitDepth: 16,
          linearPCMIsBigEndian: false,
          linearPCMIsFloat: false,
        },
        web: {
          mimeType: "audio/webm",
          bitsPerSecond: 128000,
        },
      });

      this.recording = recording;
      
      this.recording.setOnRecordingStatusUpdate((status) => {
        this.durationMillis = status.durationMillis;
      });

    } catch (err) {
      console.error("Failed to start recording", err);
      throw err;
    }
  }

  async pauseRecording(): Promise<void> {
    if (this.recording) {
      await this.recording.pauseAsync();
    }
  }

  async resumeRecording(): Promise<void> {
    if (this.recording) {
      await this.recording.startAsync();
    }
  }

  async stopRecording(): Promise<AudioRecordingResult | null> {
    if (!this.recording) return null;

    await this.recording.stopAndUnloadAsync();
    await Audio.setAudioModeAsync({ allowsRecordingIOS: false });
    const uri = this.recording.getURI();
    
    this.recording = null;

    if (!uri) return null;

    return {
      filePath: uri,
      durationSeconds: Math.floor(this.durationMillis / 1000),
    };
  }

  async dispose(): Promise<void> {
    if (this.recording) {
      await this.recording.stopAndUnloadAsync();
      this.recording = null;
    }
  }
}