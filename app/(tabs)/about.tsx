import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function AboutScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.appName}>Mini SIAKAD</Text>
        <Text style={styles.tagline}>
          Sistem Informasi Akademik Mahasiswa
        </Text>
      </View>

      {/* CARD ABOUT */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Tentang Aplikasi</Text>
        <Text style={styles.text}>
          Mini SIAKAD adalah aplikasi mobile berbasis React Native
          yang dirancang untuk membantu mahasiswa dalam mengelola
          aktivitas akademik seperti tugas, profil mahasiswa,
          serta menerima notifikasi akademik secara lokal.
        </Text>
      </View>

      {/* FITUR */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Fitur Utama</Text>

        <Text style={styles.listItem}>• Login Mahasiswa</Text>
        <Text style={styles.listItem}>• Dashboard Akademik</Text>
        <Text style={styles.listItem}>• Manajemen Tugas</Text>
        <Text style={styles.listItem}>• Profil Mahasiswa</Text>
        <Text style={styles.listItem}>• Local Notification</Text>
      </View>

      {/* DEVELOPER */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Pengembang</Text>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Nama</Text>
          <Text style={styles.value}>Sabil Rusydi Ilahi</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Program Studi</Text>
          <Text style={styles.value}>Sistem Informasi</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Mata Kuliah</Text>
          <Text style={styles.value}>
            Pemrograman Mobile
          </Text>
        </View>
      </View>

      {/* FOOTER */}
      <Text style={styles.footer}>
        Versi Aplikasi 1.0.0
      </Text>
    </ScrollView>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#f4f6f8',
  },
  header: {
    backgroundColor: '#2563eb',
    borderRadius: 16,
    padding: 24,
    marginBottom: 20,
  },
  appName: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  tagline: {
    color: '#e0e7ff',
    marginTop: 6,
    fontSize: 14,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#111827',
  },
  text: {
    color: '#374151',
    lineHeight: 20,
  },
  listItem: {
    color: '#374151',
    marginBottom: 6,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  label: {
    color: '#6b7280',
    fontSize: 13,
  },
  value: {
    fontWeight: '600',
    color: '#111827',
  },
  footer: {
    textAlign: 'center',
    color: '#9ca3af',
    marginTop: 10,
    fontSize: 12,
  },
});
