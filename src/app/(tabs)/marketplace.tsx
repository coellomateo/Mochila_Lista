// src/app/(tabs)/marketplace.tsx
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
import { useMarketplace } from '../../hooks/useMarketplace';

const onlyLettersAndSpaces = (text: string) =>
  text.replace(/[^A-Za-zÁÉÍÓÚÜáéíóúüÑñ\s]/g, '');

const onlyPriceNumbers = (text: string) => {
  const cleaned = text.replace(/[^0-9.]/g, '');
  const parts = cleaned.split('.');
  if (parts.length <= 2) return cleaned;
  return `${parts[0]}.${parts.slice(1).join('')}`;
};

const onlyWhatsAppNumbers = (text: string) => text.replace(/[^0-9]/g, '');

export default function MarketplaceScreen() {
  const insets = useSafeAreaInsets();
  const { items, addItem, deleteItem } = useMarketplace();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<'Tutoría' | 'Producto' | 'Servicio'>('Tutoría');
  const [price, setPrice] = useState('');
  const [author, setAuthor] = useState('');
  const [contact, setContact] = useState('');

  const handlePublish = () => {
    const cleanTitle = onlyLettersAndSpaces(title).trim();
    const cleanPrice = onlyPriceNumbers(price).trim();
    const cleanAuthor = onlyLettersAndSpaces(author).trim();
    const cleanContact = onlyWhatsAppNumbers(contact).trim();

    if (!cleanTitle || !cleanPrice) return;

    addItem(
      cleanTitle,
      category,
      `$${cleanPrice}`,
      cleanAuthor,
      cleanContact
    );

    setTitle('');
    setPrice('');
    setAuthor('');
    setContact('');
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
        <Text style={styles.title}>🛒 Mercado Estudiantil</Text>
        <Text style={styles.subtitle}>Tutorías, productos y servicios entre compañeros</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Publicar Oferta o Tutoría</Text>

        <View style={styles.categoryRow}>
          {(['Tutoría', 'Producto', 'Servicio'] as const).map((cat) => {
            const active = category === cat;
            return (
              <TouchableOpacity
                key={cat}
                onPress={() => setCategory(cat)}
                style={[
                  styles.categoryBtn,
                  active ? styles.categoryActive : styles.categoryInactive,
                ]}
              >
                <Text
                  style={[
                    styles.categoryText,
                    active ? styles.categoryTextActive : styles.categoryTextInactive,
                  ]}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <TextInput
          placeholder="Título (ej. Tutoria de Matematicas)"
          placeholderTextColor="#64748b"
          value={title}
          onChangeText={(text) => setTitle(onlyLettersAndSpaces(text))}
          style={styles.input}
        />

        <TextInput
          placeholder="Precio (ej. 5)"
          placeholderTextColor="#64748b"
          value={price}
          onChangeText={(text) => setPrice(onlyPriceNumbers(text))}
          keyboardType="decimal-pad"
          style={styles.input}
        />

        <TextInput
          placeholder="Tu Nombre"
          placeholderTextColor="#64748b"
          value={author}
          onChangeText={(text) => setAuthor(onlyLettersAndSpaces(text))}
          style={styles.input}
        />

        <TextInput
          placeholder="Número de WhatsApp"
          placeholderTextColor="#64748b"
          value={contact}
          onChangeText={(text) => setContact(onlyWhatsAppNumbers(text))}
          keyboardType="number-pad"
          style={styles.input}
        />

        <TouchableOpacity onPress={handlePublish} style={styles.submitBtn}>
          <Text style={styles.submitBtnText}>Publicar en el Mercado</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Ofertas Disponibles</Text>

      {items.length === 0 ? (
        <Text style={styles.emptyText}>No hay publicaciones activas.</Text>
      ) : (
        items.map((item) => (
          <View key={item.id} style={styles.itemCard}>
            <View style={styles.itemTopRow}>
              <Text style={styles.itemCategory}>{item.category}</Text>
              <Text style={styles.itemPrice}>{item.price}</Text>
            </View>

            <Text style={styles.itemTitle}>{item.title}</Text>

            <View style={styles.itemFooter}>
              <Text style={styles.itemMeta} numberOfLines={1}>
                👤 {item.author || 'Anónimo'} | 📱 {item.contact || 'Sin número'}
              </Text>
              <TouchableOpacity onPress={() => deleteItem(item.id)} style={styles.deleteBtn}>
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
  categoryRow: {
    flexDirection: 'row',
    gap: 8,
  },
  categoryBtn: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1,
  },
  categoryActive: {
    backgroundColor: 'rgba(220, 38, 38, 0.22)',
    borderColor: '#ef4444',
  },
  categoryInactive: {
    backgroundColor: '#071326',
    borderColor: '#1e3a5f',
  },
  categoryText: {
    fontSize: 13,
    fontWeight: '700',
  },
  categoryTextActive: {
    color: '#fca5a5',
  },
  categoryTextInactive: {
    color: '#94a3b8',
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
    backgroundColor: '#1d4ed8',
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
    gap: 6,
  },
  itemTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemCategory: {
    color: '#f87171',
    fontWeight: '800',
    fontSize: 12,
    textTransform: 'uppercase',
  },
  itemPrice: {
    color: '#60a5fa',
    fontWeight: '800',
    fontSize: 14,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#f8fafc',
  },
  itemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
    marginTop: 4,
    borderTopWidth: 1,
    borderTopColor: '#1e3a5f',
    gap: 8,
  },
  itemMeta: {
    flex: 1,
    fontSize: 12,
    color: '#cbd5e1',
  },
  deleteBtn: {
    padding: 4,
  },
});