import React from 'react';
import { View, StyleSheet, Image, Pressable } from 'react-native';
import { ThemedText } from '../themed-text';
import { Colors } from '../../constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';

interface EventCardProps {
  title: string;
  image: string;
  date: string;
  city: string;
  price: string | number;
  category: string;
  onPress?: () => void;
}

export const EventCard: React.FC<EventCardProps> = ({
  title,
  image,
  date,
  city,
  price,
  category,
  onPress,
}) => {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Image source={{ uri: image }} style={styles.image} />
      
      {/* Category Tag */}
      <View style={styles.categoryContainer}>
        <BlurView intensity={30} style={styles.categoryBlur}>
          <ThemedText style={styles.categoryText}>{category}</ThemedText>
        </BlurView>
      </View>

      <View style={styles.content}>
        <ThemedText type="subtitle" style={styles.title}>{title}</ThemedText>
        
        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <Ionicons name="calendar-outline" size={14} color={Colors.dark.icon} />
            <ThemedText style={styles.infoText}>{date}</ThemedText>
          </View>
          <View style={styles.infoItem}>
            <Ionicons name="location-outline" size={14} color={Colors.dark.icon} />
            <ThemedText style={styles.infoText}>{city}</ThemedText>
          </View>
        </View>

        <View style={styles.footer}>
          <ThemedText style={styles.price}>{price === 0 || price === '0' ? 'Ücretsiz' : `₺${price}`}</ThemedText>
          <Pressable style={styles.button} onPress={onPress}>
            <ThemedText style={styles.buttonText}>Bilet Satın Al</ThemedText>
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.dark.cardBackground,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.dark.border,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  image: {
    width: '100%',
    height: 180,
    resizeMode: 'cover',
  },
  categoryContainer: {
    position: 'absolute',
    top: 12,
    right: 12,
    borderRadius: 12,
    overflow: 'hidden',
  },
  categoryBlur: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  categoryText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
  },
  content: {
    padding: 16,
  },
  title: {
    marginBottom: 8,
    color: Colors.dark.text,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 12,
    gap: 16,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  infoText: {
    fontSize: 13,
    color: Colors.dark.icon,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.dark.accent,
  },
  button: {
    backgroundColor: Colors.dark.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
  },
  buttonText: {
    color: '#FFF',
    fontWeight: '600',
    fontSize: 14,
  },
});
