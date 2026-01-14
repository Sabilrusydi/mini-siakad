import AsyncStorage from '@react-native-async-storage/async-storage';

export type Profile = {
  nama: string;
  nim: string;
  prodi: string;
  alamat: string;
  photo?: string;
};

const KEY = 'PROFILE_DATA';

export async function saveProfile(data: Profile) {
  await AsyncStorage.setItem(KEY, JSON.stringify(data));
}

export async function getProfile(): Promise<Profile | null> {
  const data = await AsyncStorage.getItem(KEY);
  return data ? JSON.parse(data) : null;
}
