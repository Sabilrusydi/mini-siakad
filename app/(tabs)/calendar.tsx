import { View, Text, FlatList, Button } from 'react-native';
import { academicCalendar } from '../../data/academicCalendar';
import { scheduleReminder } from '../../services/reminderService';

export default function CalendarScreen() {
  async function handleReminder(item: any) {
    await scheduleReminder(item.title, item.date);
    alert('Reminder berhasil diaktifkan');
  }

  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 18, fontWeight: 'bold' }}>
        Kalender Akademik
      </Text>

      <FlatList
        data={academicCalendar}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View
            style={{
              marginVertical: 10,
              padding: 12,
              backgroundColor: '#fff',
              borderRadius: 10,
              elevation: 2,
            }}
          >
            <Text style={{ fontWeight: 'bold' }}>
              {item.title}
            </Text>
            <Text>Tanggal: {item.date}</Text>

            <View style={{ marginTop: 8 }}>
              <Button
                title="Aktifkan Reminder"
                onPress={() => handleReminder(item)}
              />
            </View>
          </View>
        )}
      />
    </View>
  );
}
