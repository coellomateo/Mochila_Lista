// src/app/(tabs)/campus.tsx
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useCampus } from '../../hooks/useCampus';

const onlyLettersAndSpaces = (text: string) =>
  text.replace(/[^A-Za-zÁÉÍÓÚÜáéíóúüÑñ\s]/g, '');

const onlyScheduleChars = (text: string) =>
  text.replace(/[^0-9\-\s]/g, '');

export default function CampusScreen() {
  const insets = useSafeAreaInsets();
  const { reservations, addReservation, deleteReservation } = useCampus();

  const [type, setType] = useState<'Cancha' | 'Bar'>('Cancha');
  const [title, setTitle] = useState('');
  const [timeSlot, setTimeSlot] = useState('');

  const handleReserve = () => {
    const cleanTitle = onlyLettersAndSpaces(title).trim();
    const cleanTimeSlot = onlyScheduleChars(timeSlot).trim();

    if (!cleanTitle || !cleanTimeSlot) return;

    addReservation(type, cleanTitle, cleanTimeSlot, 'Hoy');
    setTitle('');
    setTimeSlot('');
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={{
        paddingTop: insets.top + 16,
        paddingHorizontal: 16,
        paddingBottom: insets.bottom + 28,
      }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.title}>🏫 Campus y Servicios</Text>
        <Text style={styles.subtitle}>Reserva de canchas y pedidos rápidos al bar</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Nueva Reserva o Pedido</Text>

        <View style={styles.typeRow}>
          <TouchableOpacity
            onPress={() => setType('Cancha')}
            style={[
              styles.typeBtn,
              type === 'Cancha' ? styles.canchaActive : styles.typeInactive,
            ]}
          >
            <Text style={styles.typeBtnText}>Cancha 🏀</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setType('Bar')}
            style={[
              styles.typeBtn,
              type === 'Bar' ? styles.barActive : styles.typeInactive,
            ]}
          >
            <Text style={styles.typeBtnText}>Bar 🍔</Text>
          </TouchableOpacity>
        </View>

        <TextInput
          placeholder={
            type === 'Cancha'
              ? 'Nombre de la cancha'
              : 'Pedido al bar'
          }
          placeholderTextColor="#64748b"
          value={title}
          onChangeText={(text) => setTitle(onlyLettersAndSpaces(text))}
          style={styles.input}
        />

        <TextInput
          placeholder="Horario (ej. 10 - 11)"
          placeholderTextColor="#64748b"
          value={timeSlot}
          onChangeText={(text) => setTimeSlot(onlyScheduleChars(text))}
          keyboardType="numbers-and-punctuation"
          style={styles.input}
        />

        <TouchableOpacity onPress={handleReserve} style={styles.submitBtn}>
          <Text style={styles.submitBtnText}>Confirmar Reserva</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Tus Reservas Activas</Text>

      {reservations.length === 0 ? (
        <Text style={styles.emptyText}>No hay reservas registradas.</Text>
      ) : (
        reservations.map((res) => (
          <View key={res.id} style={styles.itemCard}>
            <View style={styles.itemTopRow}>
              <Text style={styles.itemType}>{res.type}</Text>
              <Text style={styles.itemDate}>📅 {res.date}</Text>
            </View>

            <Text style={styles.itemTitle}>{res.title}</Text>
            <Text style={styles.itemTime}>⏰ {res.timeSlot}</Text>

            <View style={styles.itemFooter}>
              <TouchableOpacity
                onPress={() => deleteReservation(res.id)}
                style={styles.deleteBtn}
              >
                <Ionicons name="trash-outline" size={20} color="#ef4444" />
              </TouchableOpacity>
            </View>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#071326',
  },
  header: {
    marginBottom: 20,
    gap: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#f8fafc',
  },
  subtitle: {
    fontSize: 14,
    color: '#cbd5e1',
  },
  card: {
    backgroundColor: '#0c1d38',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1e3a5f',
    marginBottom: 24,
    gap: 12,
  },
  cardTitle: {
    color: '#f8fafc',
    fontWeight: '700',
    fontSize: 16,
  },
  typeRow: {
    flexDirection: 'row',
    gap: 10,
  },
  typeBtn: {
    flex: 1,
    paddingVertical: 11,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
  },
  canchaActive: {
    backgroundColor: '#1d4ed8',
    borderColor: '#60a5fa',
  },
  barActive: {
    backgroundColor: '#dc2626',
    borderColor: '#f87171',
  },
  typeInactive: {
    backgroundColor: '#071326',
    borderColor: '#1e3a5f',
  },
  typeBtnText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 14,
  },
  input: {
    backgroundColor: '#071326',
    borderWidth: 1,
    borderColor: '#1e3a5f',
    color: '#f8fafc',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
    fontSize: 14,
  },
  submitBtn: {
    backgroundColor: '#dc2626',
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 2,
  },
  submitBtnText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#f8fafc',
    marginBottom: 12,
  },
  emptyText: {
    color: '#94a3b8',
    textAlign: 'center',
    paddingVertical: 24,
    fontSize: 14,
  },
  itemCard: {
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1e3a5f',
    marginBottom: 12,
    backgroundColor: '#0c1d38',
    gap: 4,
  },
  itemTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemType: {
    color: '#60a5fa',
    fontWeight: '800',
    fontSize: 12,
    textTransform: 'uppercase',
  },
  itemDate: {
    color: '#cbd5e1',
    fontSize: 12,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#f8fafc',
    marginTop: 2,
  },
  itemTime: {
    fontSize: 13,
    color: '#f87171',
    fontWeight: '600',
  },
  itemFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingTop: 8,
    marginTop: 4,
    borderTopWidth: 1,
    borderTopColor: '#1e3a5f',
  },
  deleteBtn: {
    padding: 4,
  },
});