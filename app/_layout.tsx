import { useEffect } from 'react';
import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import { Slot } from 'expo-router';
import { AppProvider } from '../context/AppContext';
import { AuthProvider } from '../context/AuthContext';

/**
 * Notification handler
 * WAJIB diletakkan di luar component
 */
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export default function RootLayout() {
  useEffect(() => {
    /**
     * Request permission notification
     * Web TIDAK didukung → harus dicek
     */
    async function setupNotification() {
      if (Platform.OS === 'web') return;

      const { status } =
        await Notifications.getPermissionsAsync();

      if (status !== 'granted') {
        await Notifications.requestPermissionsAsync();
      }
    }

    setupNotification();
  }, []);

  return (
    <AuthProvider>
      <AppProvider>
        <Slot />
      </AppProvider>
    </AuthProvider>
  );
}
