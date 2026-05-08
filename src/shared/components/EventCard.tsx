import React from 'react';
import { StyleSheet, View, Text, Image, TouchableOpacity, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { Calendar, MapPin } from 'lucide-react-native';
import { IEvent } from '../../features/events/Event.repository';

interface EventCardProps {
  event: IEvent;
  onPress: (event: IEvent) => void;
}

export const EventCard: React.FC<EventCardProps> = ({ event, onPress }) => {
  return (
    <TouchableOpacity 
      style={styles.cardContainer} 
      onPress={() => onPress(event)} 
      activeOpacity={0.9}
    >
      <BlurView intensity={30} tint="light" style={styles.glass}>
        <Image 
          source={{ uri: event.imageUrl || 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800' }} 
          style={styles.image} 
        />
        <View style={styles.content}>
          <Text style={styles.category}>{event.category}</Text>
          <Text style={styles.title}>{event.name}</Text>
          
          <View style={styles.infoRow}>
            <Calendar size={14} color="#64748b" />
            <Text style={styles.infoText}>{new Date(event.date).toLocaleDateString('tr-TR')}</Text>
          </View>
          
          <View style={styles.infoRow}>
            <MapPin size={14} color="#64748b" />
            <Text style={styles.infoText}>{event.city}</Text>
          </View>
          
          <View style={styles.footer}>
            <Text style={styles.participantText}>{event.participants?.length || 0} Katılımcı</Text>
            
            <TouchableOpacity onPress={() => onPress(event)}>
              <LinearGradient 
                colors={['#3b82f6', '#8b5cf6']} 
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.button}
              >
                <Text style={styles.buttonText}>İncele</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      </BlurView>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    marginBottom: 20,
    borderRadius: 40,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  glass: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 10,
  },
  image: {
    width: '100%',
    height: 160,
    borderRadius: 32,
    marginBottom: 12,
  },
  content: {
    paddingHorizontal: 10,
    paddingBottom: 10,
  },
  category: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#3b82f6',
    textTransform: 'uppercase',
    marginBottom: 4,
    letterSpacing: 1,
  },
  title: {
    fontSize: 22,
    fontWeight: '900',
    color: '#f1f5f9',
    marginBottom: 10,
    letterSpacing: -0.5,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
    gap: 6,
  },
  infoText: {
    fontSize: 14,
    color: '#cbd5e1',
    fontWeight: '500',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 15,
  },
  participantText: {
    fontSize: 14,
    color: '#94a3b8',
    fontWeight: '600',
  },
  button: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 16,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
