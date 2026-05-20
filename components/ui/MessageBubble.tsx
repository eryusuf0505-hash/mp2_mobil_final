import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ThemedText } from '../themed-text';
import { Colors } from '../../constants/theme';
import { GradientView } from './GradientView';

import { TouchableOpacity } from 'react-native';

interface MessageBubbleProps {
  content: string;
  sender: string;
  isMe: boolean;
  timestamp: string;
  onPress?: () => void;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({
  content,
  sender,
  isMe,
  timestamp,
  onPress,
}) => {
  return (
    <TouchableOpacity 
      activeOpacity={0.8}
      onPress={onPress}
      disabled={!onPress}
      style={[styles.container, isMe ? styles.myContainer : styles.otherContainer]}
    >
      {!isMe && <ThemedText style={styles.senderName}>{sender}</ThemedText>}
      
      {isMe ? (
        <GradientView style={styles.myBubble}>
          <ThemedText style={styles.messageText}>{content}</ThemedText>
        </GradientView>
      ) : (
        <View style={styles.otherBubble}>
          <ThemedText style={styles.messageText}>{content}</ThemedText>
        </View>
      )}
      
      <ThemedText style={styles.timestamp}>{timestamp}</ThemedText>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
    maxWidth: '80%',
  },
  myContainer: {
    alignSelf: 'flex-end',
    alignItems: 'flex-end',
  },
  otherContainer: {
    alignSelf: 'flex-start',
  },
  senderName: {
    fontSize: 12,
    color: Colors.dark.icon,
    marginBottom: 4,
    marginLeft: 4,
  },
  myBubble: {
    borderRadius: 20,
    borderBottomRightRadius: 4,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  otherBubble: {
    backgroundColor: Colors.dark.cardBackground,
    borderRadius: 20,
    borderBottomLeftRadius: 4,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: Colors.dark.border,
  },
  messageText: {
    color: '#FFF',
    fontSize: 15,
    lineHeight: 20,
  },
  timestamp: {
    fontSize: 10,
    color: Colors.dark.icon,
    marginTop: 4,
    marginHorizontal: 4,
  },
});
