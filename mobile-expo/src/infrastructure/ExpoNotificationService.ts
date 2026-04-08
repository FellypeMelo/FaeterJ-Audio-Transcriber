import * as Notifications from "expo-notifications";
import { INotificationService } from "../domain/interfaces/INotificationService";

export class ExpoNotificationService implements INotificationService {
  async init(): Promise<void> {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== "granted") {
      console.warn("Failed to get push token for push notification!");
      return;
    }

    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
        shouldShowBanner: true,
        shouldShowList: true,
      }),
    });
  }

  async showTranscriptionComplete(audioId: string, text: string): Promise<void> {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: `Transcription Ready: ${audioId}`,
        body: text,
        data: { audioId },
      },
      trigger: null, // show immediately
    });
  }
}