import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

type User = {
  nim: string;
  nama: string;
  role: 'mhs' | 'dosen';
};

type AuthContextType = {
  user: User | null;
  token: string | null;
  login: (nim: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  loading: boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSession();
  }, []);

  async function loadSession() {
    const storedToken = await AsyncStorage.getItem('token');
    const storedUser = await AsyncStorage.getItem('user');

    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }

  async function login(nim: string, password: string) {
    // 🔁 DUMMY LOGIN (NANTI DIGANTI API)
    if (password !== nim) return false;

    const fakeToken = 'jwt-token-dummy';
    const fakeUser: User = {
      nim,
      nama: 'Mahasiswa Demo',
      role: 'mhs',
    };

    await AsyncStorage.setItem('token', fakeToken);
    await AsyncStorage.setItem('user', JSON.stringify(fakeUser));

    setToken(fakeToken);
    setUser(fakeUser);
    return true;
  }

  async function logout() {
    await AsyncStorage.removeItem('token');
    await AsyncStorage.removeItem('user');
    setUser(null);
    setToken(null);
  }

  return (
    <AuthContext.Provider
      value={{ user, token, login, logout, loading }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
