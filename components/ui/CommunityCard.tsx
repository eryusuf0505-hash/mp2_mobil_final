import React from 'react';
import { View, StyleSheet, Image, Pressable } from 'react-native';
import { ThemedText } from '../themed-text';
import { Colors } from '../../constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { GradientView } from './GradientView';

interface CommunityCardProps {
  name: string;
  description: string;
  image?: string;
  memberCount: number;
  isJoined?: boolean;
  onJoin?: () => void;
  onPress?: () => void;
}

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
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          {image ? (
            <Image source={{ uri: image }} style={styles.image} />
          ) : (
            <GradientView style={styles.placeholderIcon}>
              <Ionicons name="people" size={24} color="#FFF" />
            </GradientView>
          )}
        </View>
        
        <View style={styles.titleContainer}>
          <ThemedText type="subtitle" style={styles.name}>{name}</ThemedText>
          <View style={styles.memberRow}>
            <Ionicons name="person-outline" size={12} color={Colors.dark.icon} />
            <ThemedText style={styles.memberText}>{memberCount} Üye</ThemedText>
          </View>
        </View>
      </View>

      <ThemedText numberOfLines={2} style={styles.description}>{description}</ThemedText>

      <View style={styles.footer}>
        {isJoined ? (
          <View style={styles.joinedBadge}>
            <Ionicons name="checkmark-circle" size={16} color={Colors.dark.secondary} />
            <ThemedText style={styles.joinedText}>Katılındı</ThemedText>
          </View>
        ) : (
          <Pressable onPress={onJoin} style={({ pressed }) => [
            styles.joinButton,
            pressed && { opacity: 0.8 }
          ]}>
            <GradientView style={styles.joinGradient}>
              <ThemedText style={styles.joinButtonText}>Katıl</ThemedText>
            </GradientView>
          </Pressable>
        )}
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.dark.cardBackground,
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.dark.border,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 15,
    overflow: 'hidden',
    marginRight: 12,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  placeholderIcon: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  titleContainer: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    color: Colors.dark.text,
  },
  memberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  memberText: {
    fontSize: 12,
    color: Colors.dark.icon,
  },
  description: {
    fontSize: 14,
    color: Colors.dark.icon,
    lineHeight: 20,
    marginBottom: 16,
  },
  footer: {
    alignItems: 'flex-end',
  },
  joinButton: {
    width: 100,
    height: 36,
    borderRadius: 18,
    overflow: 'hidden',
  },
  joinGradient: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  joinButtonText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 14,
  },
  joinedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: 'rgba(0, 210, 255, 0.1)',
    borderRadius: 12,
  },
  joinedText: {
    color: Colors.dark.secondary,
    fontWeight: '600',
    fontSize: 13,
  },
});
