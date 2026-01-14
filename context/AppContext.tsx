import { createContext, useContext, useState, ReactNode } from 'react';

type Biodata = {
  nama: string;
  nim: string;
  prodi: string;
  alamat: string;
  photo?: string; 
};

type AppContextType = {
  biodata: Biodata;
  setBiodata: (data: Biodata) => void;
  isDark: boolean;
  toggleTheme: () => void;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [biodata, setBiodata] = useState<Biodata>({
    nama: '',
    nim: '',
    prodi: '',
    alamat: '',
    photo: undefined,
  });

  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <AppContext.Provider
      value={{ biodata, setBiodata, isDark, toggleTheme }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
