import React from 'react';
import { View, StyleSheet, Image, Pressable, Dimensions } from 'react-native';
import { ThemedText } from '../themed-text';
import { Colors } from '../../constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';

interface CommunityCardProps {
  name: string;
  description: string;
  image?: string;
  memberCount: number;
  isJoined?: boolean;
  onJoin?: () => void;
  onPress?: () => void;
}

const { width } = Dimensions.get('window');

export const CommunityCard: React.FC<CommunityCardProps> = ({
  name,
  description,
  image,
  memberCount,
  isJoined,
  onJoin,
  onPress,
}) => {
  return (
    <Pressable 
      style={({ pressed }) => [
        styles.cardContainer,
        pressed && { transform: [{ scale: 0.98 }] }
      ]} 
      onPress={onPress}
    >
      {/* Background Image / Placeholder */}
      <View style={styles.imageWrapper}>
        {image ? (
          <Image source={{ uri: image }} style={styles.bgImage} />
        ) : (
          <LinearGradient 
            colors={[Colors.dark.primary, Colors.dark.secondary]} 
            style={styles.bgImage}
          />
        )}
        <LinearGradient 
          colors={['transparent', 'rgba(15,15,18,0.9)', '#0F0F12']} 
          style={styles.overlay}
        />
      </View>

      <View style={styles.content}>
        <View style={styles.topRow}>
          <View style={styles.titleArea}>
            <ThemedText style={styles.name}>{name}</ThemedText>
            <View style={styles.memberBadge}>
              <Ionicons name="people" size={14} color={Colors.dark.secondary} />
              <ThemedText style={styles.memberText}>{memberCount} Üye</ThemedText>
            </View>
          </View>
          
          <View style={styles.actionArea}>
            {isJoined ? (
              <BlurView intensity={20} tint="light" style={styles.joinedBadge}>
                <Ionicons name="checkmark-done" size={16} color={Colors.dark.secondary} />
                <ThemedText style={styles.joinedText}>Katılındı</ThemedText>
              </BlurView>
            ) : (
              <Pressable onPress={onJoin}>
                <LinearGradient 
                  colors={[Colors.dark.primary, Colors.dark.accent]} 
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.joinBtn}
                >
                  <ThemedText style={styles.joinBtnText}>Katıl</ThemedText>
                </LinearGradient>
              </Pressable>
            )}
          </View>
        </View>

        <ThemedText numberOfLines={2} style={styles.description}>
          {description}
        </ThemedText>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    height: 180,
    borderRadius: 24,
    marginBottom: 20,
    backgroundColor: '#1E1E26',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  imageWrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  bgImage: {
    width: '100%',
    height: '120%', // Slightly larger for parallax-like effect if needed
    opacity: 0.6,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  content: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 20,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 10,
  },
  titleArea: {
    flex: 1,
  },
  name: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFF',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  memberBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(0, 210, 255, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  memberText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.dark.secondary,
  },
  actionArea: {
    marginLeft: 10,
  },
  description: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    lineHeight: 20,
  },
  joinBtn: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 14,
    shadowColor: Colors.dark.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  joinBtnText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 14,
  },
  joinedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(0, 210, 255, 0.3)',
    overflow: 'hidden',
  },
  joinedText: {
    color: Colors.dark.secondary,
    fontWeight: '700',
    fontSize: 13,
  },
});
