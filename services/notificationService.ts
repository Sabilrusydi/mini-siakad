import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

export async function sendLocalNotification(
  title: string,
  body: string
) {
  if (Platform.OS === 'web') {
    console.log('Notifikasi tidak didukung di web');
    return;
  }

  await Notifications.scheduleNotificationAsync({
    content: {
      title,
      body,
    },
    trigger: null, // langsung muncul
  });
}
