import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useEffect, useState } from 'react';
import { listenKHS, listenMatkul } from '../../services/khsService';
import { useAuth } from '../../context/AuthContext';

export default function KHSScreen() {
  const { user } = useAuth();
  const [khs, setKhs] = useState<any>(null);
  const [matkul, setMatkul] = useState<any[]>([]);

  useEffect(() => {
    if (!user) return;

    const unsubKHS = listenKHS(user.nim, setKhs);
    const unsubMatkul = listenMatkul(user.nim, setMatkul);

    return () => {
      unsubKHS();
      unsubMatkul();
    };
  }, [user]);

  if (!khs) {
    return <Text style={styles.loading}>Loading KHS...</Text>;
  }

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.headerCard}>
        <View>
          <Text style={styles.label}>Semester</Text>
          <Text style={styles.value}>{khs.semester}</Text>
        </View>

        <View>
          <Text style={styles.label}>IP</Text>
          <Text style={styles.ip}>{khs.ip}</Text>
        </View>
      </View>

      {/* TITLE */}
      <Text style={styles.sectionTitle}>Daftar Mata Kuliah</Text>

      {/* LIST */}
      <FlatList
        data={matkul}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 24 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.matkul}>{item.nama}</Text>

            <View style={styles.row}>
              <Text style={styles.text}>Nilai: {item.nilai}</Text>
              <Text style={styles.text}>SKS: {item.sks}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f6fa',
  },
  loading: {
    marginTop: 40,
    textAlign: 'center',
  },
  headerCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    elevation: 3,
  },
  label: {
    fontSize: 12,
    color: '#888',
  },
  value: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  ip: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2ecc71',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
    elevation: 2,
  },
  matkul: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 6,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  text: {
    fontSize: 13,
    color: '#555',
  },
});
