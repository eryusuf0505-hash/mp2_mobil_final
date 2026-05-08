import React, { useState } from 'react';
import { StyleSheet, View, Text, FlatList, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { Send, ArrowLeft, MoreVertical, Users } from 'lucide-react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { GlowBackground } from '../../src/shared/components/GlowBackground';

const MOCK_MESSAGES = [
  { id: '1', user: 'Ahmet', text: 'Selam millet! Yarınki Afterlife etkinliğine kimler geliyor?', time: '14:20', isMe: false },
  { id: '2', user: 'Sen', text: 'Ben kesin oradayım! Saat kaçta buluşuyoruz?', time: '14:22', isMe: true },
  { id: '3', user: 'Melis', text: 'Kapılar 19:00da açılıyor, 18:30da orada olalım bence.', time: '14:25', isMe: false },
  { id: '4', user: 'Sen', text: 'Harika, o zaman girişte buluşuruz.', time: '14:26', isMe: true },
];

export default function CommunityDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState(MOCK_MESSAGES);

  const sendMessage = () => {
    if (!message.trim()) return;
    const newMsg = {
      id: Date.now().toString(),
      user: 'Sen',
      text: message,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true
    };
    setMessages([...messages, newMsg]);
    setMessage('');
  };

  const renderMessage = ({ item }: any) => (
    <View style={[styles.messageRow, item.isMe ? styles.myMessageRow : styles.otherMessageRow]}>
      {!item.isMe && <View style={styles.avatarSmall}><Text style={styles.avatarTextSmall}>{item.user.charAt(0)}</Text></View>}
      <View style={[styles.bubble, item.isMe ? styles.myBubble : styles.otherBubble]}>
        {!item.isMe && <Text style={styles.userName}>{item.user}</Text>}
        <Text style={[styles.messageText, item.isMe ? styles.myText : styles.otherText]}>{item.text}</Text>
        <Text style={styles.messageTime}>{item.time}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <GlowBackground />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <ArrowLeft size={24} color="#fff" />
          </TouchableOpacity>
          <View style={styles.headerInfo}>
            <Text style={styles.communityTitle}>Modifiye & Drift TR</Text>
            <View style={styles.onlineInfo}>
              <View style={styles.onlineDot} />
              <Text style={styles.onlineText}>24 Üye Çevrimiçi</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.moreBtn}>
            <MoreVertical size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        <FlatList
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={renderMessage}
          contentContainerStyle={styles.chatList}
          showsVerticalScrollIndicator={false}
        />

        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} keyboardVerticalOffset={10}>
          <BlurView intensity={30} tint="dark" style={styles.inputWrapper}>
            <TextInput 
              style={styles.input} 
              placeholder="Mesajınızı yazın..." 
              placeholderTextColor="#94a3b8"
              value={message}
              onChangeText={setMessage}
              multiline
            />
            <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
              <LinearGradient colors={['#3b82f6', '#8b5cf6']} style={styles.sendBtnGradient}>
                <Send size={20} color="#fff" />
              </LinearGradient>
            </TouchableOpacity>
          </BlurView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
  },
  backBtn: {
    padding: 5,
  },
  headerInfo: {
    flex: 1,
    marginLeft: 15,
  },
  communityTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#fff',
  },
  onlineInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  onlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#10b981',
    marginRight: 6,
  },
  onlineText: {
    fontSize: 12,
    color: '#94a3b8',
    fontWeight: '600',
  },
  moreBtn: {
    padding: 5,
  },
  chatList: {
    padding: 20,
  },
  messageRow: {
    marginBottom: 20,
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  myMessageRow: {
    justifyContent: 'flex-end',
  },
  otherMessageRow: {
    justifyContent: 'flex-start',
  },
  avatarSmall: {
    width: 32,
    height: 32,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  avatarTextSmall: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  bubble: {
    maxWidth: '80%',
    padding: 12,
    borderRadius: 20,
  },
  myBubble: {
    backgroundColor: '#8b5cf6',
    borderBottomRightRadius: 4,
  },
  otherBubble: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  userName: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#3b82f6',
    marginBottom: 4,
  },
  messageText: {
    fontSize: 15,
    lineHeight: 20,
  },
  myText: {
    color: '#fff',
  },
  otherText: {
    color: '#e2e8f0',
  },
  messageTime: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.6)',
    alignSelf: 'flex-end',
    marginTop: 5,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    overflow: 'hidden',
  },
  input: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
    maxHeight: 100,
  },
  sendBtn: {
    marginLeft: 10,
  },
  sendBtnGradient: {
    width: 44,
    height: 44,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
