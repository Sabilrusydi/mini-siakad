import { View, Text, TouchableOpacity } from 'react-native';
import { useApp } from '../../context/AppContext';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { getTasks } from '../../services/taskStorage';

export default function HomeScreen() {
  const { isDark } = useApp();
  const [totalTasks, setTotalTasks] = useState(0);

  useEffect(() => {
    loadSummary();
  }, []);

  async function loadSummary() {
    const tasks = await getTasks();
    setTotalTasks(tasks.length);
  }

  const bg = isDark ? '#0f172a' : '#f4f6f8';
  const card = isDark ? '#1e293b' : '#ffffff';
  const text = isDark ? '#ffffff' : '#000000';
  const primary = '#2563eb';

  return (
    <View style={{ flex: 1, backgroundColor: bg, padding: 16 }}>
      {/* WELCOME */}
      <View
        style={{
          backgroundColor: primary,
          borderRadius: 16,
          padding: 20,
          marginBottom: 20,
        }}
      >
        <Text style={{ color: '#fff', fontSize: 22, fontWeight: 'bold' }}>
          👋 Selamat Datang
        </Text>
        <Text style={{ color: '#e0e7ff', marginTop: 6 }}>
          di Mini SIAKAD Mahasiswa
        </Text>
      </View>

      {/* SUMMARY */}
      <View
        style={{
          backgroundColor: card,
          borderRadius: 14,
          padding: 16,
          marginBottom: 20,
        }}
      >
        <Text style={{ color: '#64748b' }}>Total Tugas Akademik</Text>
        <Text
          style={{
            fontSize: 28,
            fontWeight: 'bold',
            color: text,
            marginTop: 4,
          }}
        >
          {totalTasks}
        </Text>
      </View>

      {/* NAVIGATION */}
      <TouchableOpacity
        onPress={() => router.push('/(tabs)/tugas')}
        style={{
          backgroundColor: '#10b981',
          padding: 16,
          borderRadius: 14,
          alignItems: 'center',
        }}
      >
        <Text style={{ color: '#fff', fontWeight: '600' }}>
          📚 Kelola Tugas Akademik
        </Text>
      </TouchableOpacity>
    </View>
  );
}
