import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Modal,
} from 'react-native';
import { useEffect, useState } from 'react';
import { Task, getTasks, saveTasks } from '../../services/taskStorage';
import { useApp } from '../../context/AppContext';
import { sendLocalNotification } from '../../services/notificationService';

export default function HomeScreen() {
  const { isDark } = useApp();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState('');
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  useEffect(() => {
    loadTasks();
  }, []);

  async function loadTasks() {
    const data = await getTasks();
    setTasks(data);
  }

  async function addTask() {
    if (!title.trim()) return;

    const newTask: Task = {
      id: Date.now().toString(),
      title,
      done: false,
    };

    const updated = [...tasks, newTask];
    setTasks(updated);
    await saveTasks(updated);
    setTitle('');

    await sendLocalNotification(
      'Tugas Baru',
      'Tugas akademik berhasil ditambahkan'
    );
  }

  async function deleteTask(id: string) {
    const updated = tasks.filter((t) => t.id !== id);
    setTasks(updated);
    await saveTasks(updated);
  }

  async function updateTask() {
    if (!selectedTask) return;

    const updated = tasks.map((t) =>
      t.id === selectedTask.id ? selectedTask : t
    );

    setTasks(updated);
    await saveTasks(updated);
    setSelectedTask(null);

    await sendLocalNotification(
      'Tugas Diperbarui',
      'Perubahan tugas berhasil disimpan'
    );
  }

  async function notifyAcademic() {
    await sendLocalNotification(
      'Informasi Akademik',
      'Silakan cek informasi akademik terbaru'
    );
  }

  const bg = isDark ? '#0f172a' : '#f4f6f8';
  const card = isDark ? '#1e293b' : '#ffffff';
  const text = isDark ? '#ffffff' : '#000000';
  const subText = '#64748b';
  const primary = '#2563eb';
  const success = '#10b981';

  return (
    <View style={{ flex: 1, backgroundColor: bg, padding: 16 }}>
     

      {/* QUICK INFO */}
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginBottom: 20,
        }}
      >
        <View
          style={{
            backgroundColor: card,
            borderRadius: 12,
            padding: 16,
            flex: 1,
            marginRight: 8,
          }}
        >
          <Text style={{ color: subText, fontSize: 12 }}>
            Total Tugas
          </Text>
          <Text
            style={{
              fontSize: 22,
              fontWeight: 'bold',
              color: text,
            }}
          >
            {tasks.length}
          </Text>
        </View>

        <View
          style={{
            backgroundColor: card,
            borderRadius: 12,
            padding: 16,
            flex: 1,
            marginLeft: 8,
          }}
        >
          <Text style={{ color: subText, fontSize: 12 }}>
            Status Akademik
          </Text>
          <Text
            style={{
              fontSize: 16,
              fontWeight: 'bold',
              color: success,
            }}
          >
            Aktif
          </Text>
        </View>
      </View>

      {/* INPUT CARD */}
      <View
        style={{
          backgroundColor: card,
          borderRadius: 14,
          padding: 16,
          marginBottom: 16,
        }}
      >
        <Text style={{ fontWeight: '600', color: text, marginBottom: 8 }}>
          Tambah Tugas Akademik
        </Text>

        <TextInput
          placeholder="Contoh: Kumpulkan laporan UAS"
          placeholderTextColor="#94a3b8"
          value={title}
          onChangeText={setTitle}
          style={{
            borderWidth: 1,
            borderColor: '#e5e7eb',
            borderRadius: 10,
            padding: 12,
            color: text,
            marginBottom: 12,
          }}
        />

        <TouchableOpacity
          onPress={addTask}
          style={{
            backgroundColor: primary,
            padding: 14,
            borderRadius: 10,
            alignItems: 'center',
          }}
        >
          <Text style={{ color: '#fff', fontWeight: '600' }}>
            Tambah Tugas
          </Text>
        </TouchableOpacity>
      </View>

      {/* ACTION */}
      <TouchableOpacity
        onPress={notifyAcademic}
        style={{
          backgroundColor: success,
          padding: 14,
          borderRadius: 12,
          alignItems: 'center',
          marginBottom: 16,
        }}
      >
        <Text style={{ color: '#fff', fontWeight: '600' }}>
          🔔 Cek Informasi Akademik
        </Text>
      </TouchableOpacity>

      {/* TASK LIST */}
      <Text
        style={{
          fontWeight: '600',
          fontSize: 16,
          color: text,
          marginBottom: 8,
        }}
      >
        Tugas Terbaru
      </Text>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={{ color: subText, marginTop: 12 }}>
            Belum ada tugas akademik
          </Text>
        }
        renderItem={({ item }) => (
          <View
            style={{
              backgroundColor: card,
              borderRadius: 12,
              padding: 14,
              marginBottom: 10,
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Text style={{ color: text, flex: 1 }}>
              • {item.title}
            </Text>

            <View style={{ flexDirection: 'row' }}>
              <TouchableOpacity onPress={() => setSelectedTask(item)}>
                <Text style={{ color: primary, marginRight: 16 }}>
                  Edit
                </Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => deleteTask(item.id)}>
                <Text style={{ color: '#ef4444' }}>Hapus</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      {/* MODAL EDIT */}
      <Modal visible={!!selectedTask} transparent animationType="fade">
        <View
          style={{
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.4)',
            justifyContent: 'center',
            padding: 20,
          }}
        >
          <View
            style={{
              backgroundColor: '#fff',
              borderRadius: 16,
              padding: 20,
            }}
          >
            <Text style={{ fontSize: 18, fontWeight: 'bold' }}>
              Edit Tugas
            </Text>

            <TextInput
              value={selectedTask?.title}
              onChangeText={(text) =>
                setSelectedTask(
                  selectedTask
                    ? { ...selectedTask, title: text }
                    : null
                )
              }
              style={{
                borderWidth: 1,
                borderColor: '#e5e7eb',
                borderRadius: 10,
                padding: 12,
                marginVertical: 12,
              }}
            />

            <TouchableOpacity
              onPress={updateTask}
              style={{
                backgroundColor: primary,
                padding: 14,
                borderRadius: 10,
                alignItems: 'center',
                marginBottom: 8,
              }}
            >
              <Text style={{ color: '#fff', fontWeight: '600' }}>
                Simpan Perubahan
              </Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setSelectedTask(null)}>
              <Text
                style={{
                  textAlign: 'center',
                  color: '#ef4444',
                  marginTop: 6,
                }}
              >
                Batal
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}
