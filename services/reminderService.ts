import * as Notifications from 'expo-notifications';
import { SchedulableTriggerInputTypes } from 'expo-notifications';
import { Platform } from 'react-native';

export async function scheduleReminder(
  title: string,
  date: string
) {
  if (Platform.OS === 'web') return;

  const eventDate = new Date(date);
  eventDate.setHours(8, 0, 0); // 08:00 pagi

  const now = new Date();
  const secondsUntilEvent = Math.max(1, Math.floor((eventDate.getTime() - now.getTime()) / 1000));

  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Pengingat Akademik',
      body: title,
    },
    trigger: {
      type: SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: secondsUntilEvent,
    },
  });
}
