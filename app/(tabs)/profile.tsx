import {
  View,
  Text,
  TextInput,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useEffect, useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import {
  getProfile,
  saveProfile,
  Profile,
} from '../../services/profileStorage';

export default function ProfileScreen() {
  const [profile, setProfile] = useState<Profile>({
    nama: '',
    nim: '',
    prodi: '',
    alamat: '',
  });

  const [isEdit, setIsEdit] = useState(false);

  useEffect(() => {
    loadProfile();
  }, []);

  async function loadProfile() {
    const data = await getProfile();
    if (data) setProfile(data);
  }

  async function pickImage() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });

    if (!result.canceled) {
      setProfile({ ...profile, photo: result.assets[0].uri });
    }
  }

  async function save() {
    await saveProfile(profile);
    setIsEdit(false);
    alert('Profil berhasil diperbarui');
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* HEADER */}
      <Text style={styles.title}>Profil Mahasiswa</Text>
      <Text style={styles.subtitle}>
        Informasi data diri mahasiswa
      </Text>

      {/* CARD */}
      <View style={styles.card}>
        {/* AVATAR */}
        <View style={styles.avatarWrapper}>
          <Image
            source={
              profile.photo
                ? { uri: profile.photo }
                : require('../../assets/images/profile.jpg')
            }
            style={styles.avatar}
          />

          {isEdit && (
            <TouchableOpacity onPress={pickImage}>
              <Text style={styles.changePhoto}>Ubah Foto</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* ===== VIEW MODE ===== */}
        {!isEdit && (
          <>
            <ProfileItem label="Nama Lengkap" value={profile.nama} />
            <ProfileItem label="NIM" value={profile.nim} />
            <ProfileItem label="Program Studi" value={profile.prodi} />
            <ProfileItem label="Alamat" value={profile.alamat} />

            <TouchableOpacity
              style={styles.editButton}
              onPress={() => setIsEdit(true)}
            >
              <Text style={styles.editText}>Edit Profil</Text>
            </TouchableOpacity>
          </>
        )}

        {/* ===== EDIT MODE ===== */}
        {isEdit && (
          <>
            <FormInput
              label="Nama Lengkap"
              value={profile.nama}
              onChange={(v: any) => setProfile({ ...profile, nama: v })}
            />

            <FormInput
              label="NIM"
              value={profile.nim}
              keyboardType="number-pad"
              onChange={(v: any) => setProfile({ ...profile, nim: v })}
            />

            <FormInput
              label="Program Studi"
              value={profile.prodi}
              onChange={(v: any) => setProfile({ ...profile, prodi: v })}
            />

            <FormInput
              label="Alamat"
              value={profile.alamat}
              multiline
              onChange={(v: any) => setProfile({ ...profile, alamat: v })}
            />

            <TouchableOpacity
              style={styles.saveButton}
              onPress={save}
            >
              <Text style={styles.saveText}>Simpan Perubahan</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => setIsEdit(false)}
            >
              <Text style={styles.cancelText}>Batal</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </ScrollView>
  );
}

/* ===== COMPONENTS ===== */

function ProfileItem({
  label,
  value,
}: {
  label: string;
  value?: string;
}) {
  return (
    <View style={styles.profileItem}>
      <Text style={styles.itemLabel}>{label}</Text>
      <Text style={styles.itemValue}>
        {value || '-'}
      </Text>
    </View>
  );
}

function FormInput({
  label,
  value,
  onChange,
  multiline,
  keyboardType,
}: any) {
  return (
    <View style={styles.formGroup}>
      <Text style={styles.itemLabel}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChange}
        multiline={multiline}
        keyboardType={keyboardType}
        style={[
          styles.input,
          multiline && { height: 80 },
        ]}
      />
    </View>
  );
}

/* ===== STYLES ===== */

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#f4f6f8',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 10,
  },
  subtitle: {
    textAlign: 'center',
    color: '#6b7280',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    elevation: 3,
  },
  avatarWrapper: {
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  changePhoto: {
    marginTop: 8,
    color: '#2563eb',
    fontWeight: '600',
  },
  profileItem: {
    marginBottom: 12,
  },
  itemLabel: {
    fontSize: 13,
    color: '#6b7280',
    marginBottom: 2,
  },
  itemValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  formGroup: {
    marginBottom: 14,
  },
  input: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 10,
    padding: 12,
    backgroundColor: '#f9fafb',
  },
  editButton: {
    backgroundColor: '#2563eb',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  editText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  saveButton: {
    backgroundColor: '#16a34a',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  saveText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  cancelButton: {
    padding: 12,
    alignItems: 'center',
    marginTop: 6,
  },
  cancelText: {
    color: '#ef4444',
    fontWeight: '600',
  },
});
