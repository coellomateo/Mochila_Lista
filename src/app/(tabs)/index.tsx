// src/app/(tabs)/index.tsx
import React from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function RadarScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={{
        paddingTop: insets.top + 18,
        paddingHorizontal: 16,
        paddingBottom: insets.bottom + 24,
        gap: 14,
      }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.badge}>TÉCNICO SALESIANO</Text>
        <Text style={styles.title}>📡 Radar Estudiantil</Text>
        <Text style={styles.subtitle}>Accesos rápidos a tu campus y mercado</Text>
      </View>

      <TouchableOpacity style={styles.card} onPress={() => router.push('/(tabs)/campus')}>
        <View style={[styles.iconBox, { backgroundColor: 'rgba(37, 99, 235, 0.2)' }]}>
          <Ionicons name="basketball-outline" size={24} color="#60a5fa" />
        </View>
        <View style={styles.cardContent}>
          <Text style={styles.cardTitle}>Campus y Servicios</Text>
          <Text style={styles.cardDesc}>Reserva canchas o pide al bar rápido</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#94a3b8" />
      </TouchableOpacity>

      <TouchableOpacity style={styles.card} onPress={() => router.push('/(tabs)/marketplace')}>
        <View style={[styles.iconBox, { backgroundColor: 'rgba(220, 38, 38, 0.2)' }]}>
          <Ionicons name="storefront-outline" size={24} color="#f87171" />
        </View>
        <View style={styles.cardContent}>
          <Text style={styles.cardTitle}>Mercado Estudiantil</Text>
          <Text style={styles.cardDesc}>Publica o busca tutorías y productos</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#94a3b8" />
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#071326',
  },
  header: {
    gap: 4,
    marginBottom: 4,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#dc2626',
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '800',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    letterSpacing: 0.6,
    marginBottom: 4,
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
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0c1d38',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1e3a5f',
    padding: 16,
    gap: 12,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardContent: {
    flex: 1,
    gap: 2,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#f8fafc',
  },
  cardDesc: {
    fontSize: 13,
    color: '#94a3b8',
  },
});