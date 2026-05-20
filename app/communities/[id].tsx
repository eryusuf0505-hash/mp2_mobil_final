import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, FlatList, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, Image, ImageBackground, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { Send, ArrowLeft, MoreVertical, Users, Info } from 'lucide-react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { GlowBackground } from '../../src/shared/components/GlowBackground';
import { communityRepository, ICommunity } from '../../src/features/communities/Community.repository';
import { Colors } from '../../constants/theme';

const MOCK_MESSAGES = [
  { id: '1', user: 'Ahmet', text: 'Selam millet! Yarınki Afterlife etkinliğine kimler geliyor?', time: '14:20', isMe: false },
  { id: '2', user: 'Sen', text: 'Ben kesin oradayım! Saat kaçta buluşuyoruz?', time: '14:22', isMe: true },
  { id: '3', user: 'Melis', text: 'Kapılar 19:00da açılıyor, 18:30da orada olalım bence.', time: '14:25', isMe: false },
  { id: '4', user: 'Sen', text: 'Harika, o zaman girişte buluşuruz.', time: '14:26', isMe: true },
];

export default function CommunityDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [community, setCommunity] = useState<ICommunity | null>(null);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState(MOCK_MESSAGES);
  const [editingMessageId, setEditingMessageId] = useState<string | null>(null);

  useEffect(() => {
    const fetchCommunity = async () => {
      if (typeof id === 'string') {
        const data = await communityRepository.get_one(id);
        setCommunity(data);
      }
    };
    fetchCommunity();
  }, [id]);

  const sendMessage = () => {
    if (!message.trim()) return;

    if (editingMessageId) {
      setMessages(prev => prev.map(m => m.id === editingMessageId ? { ...m, text: message } : m));
      setEditingMessageId(null);
    } else {
      const newMsg = {
        id: Date.now().toString(),
        user: 'Sen',
        text: message,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isMe: true
      };
      setMessages([...messages, newMsg]);
    }
    setMessage('');
  };

  const handleLongPress = (item: any) => {
    if (!item.isMe) return;
    Alert.alert(
      'Mesaj Seçenekleri',
      'Ne yapmak istersiniz?',
      [
        { text: 'İptal', style: 'cancel' },
        { 
          text: 'Düzenle', 
          onPress: () => {
            setEditingMessageId(item.id);
            setMessage(item.text);
          }
        },
        { 
          text: 'Sil', 
          style: 'destructive',
          onPress: () => {
            setMessages(prev => prev.filter(m => m.id !== item.id));
          }
        }
      ]
    );
  };

  const renderMessage = ({ item }: any) => (
    <View style={[styles.messageRow, item.isMe ? styles.myMessageRow : styles.otherMessageRow]}>
      {!item.isMe && (
        <View style={styles.avatarSmall}>
          <Text style={styles.avatarTextSmall}>{item.user.charAt(0)}</Text>
        </View>
      )}
      <TouchableOpacity 
        activeOpacity={0.8}
        onPress={() => item.isMe && handleLongPress(item)}
        onLongPress={() => item.isMe && handleLongPress(item)}
        style={[styles.bubbleWrapper, item.isMe ? styles.myBubbleWrapper : styles.otherBubbleWrapper]}
      >
        <View style={[styles.bubble, item.isMe ? styles.myBubble : styles.otherBubble]}>
          {!item.isMe && <Text style={styles.userName}>{item.user}</Text>}
          <Text style={[styles.messageText, item.isMe ? styles.myText : styles.otherText]}>{item.text}</Text>
          <Text style={[styles.messageTime, item.isMe ? styles.myTime : styles.otherTime]}>{item.time}</Text>
        </View>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <ImageBackground 
        source={{ uri: community?.imageUrl || 'https://images.unsplash.com/photo-1540575861501-7ad0582373f0' }} 
        style={styles.bgImage}
        blurRadius={20}
      >
        <View style={styles.overlay} />
        <SafeAreaView style={styles.safeArea}>
          {/* Header */}
          <BlurView intensity={20} tint="dark" style={styles.header}>
            <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
              <ArrowLeft size={24} color="#fff" />
            </TouchableOpacity>
            
            <View style={styles.headerInfo}>
              <Text style={styles.communityTitle} numberOfLines={1}>{community?.name || 'Yükleniyor...'}</Text>
              <View style={styles.onlineInfo}>
                <View style={styles.onlineDot} />
                <Text style={styles.onlineText}>24 Üye Çevrimiçi</Text>
              </View>
            </View>

            <TouchableOpacity style={styles.infoBtn}>
              <Info size={22} color="#fff" />
            </TouchableOpacity>
          </BlurView>

          <FlatList
            data={messages}
            keyExtractor={(item) => item.id}
            renderItem={renderMessage}
            contentContainerStyle={styles.chatList}
            showsVerticalScrollIndicator={false}
          />

          <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} keyboardVerticalOffset={10}>
            {editingMessageId && (
              <View style={styles.editingBanner}>
                <Text style={styles.editingText}>Mesajı Düzenliyorsunuz</Text>
                <TouchableOpacity onPress={() => { setEditingMessageId(null); setMessage(''); }}>
                  <Text style={styles.cancelEditText}>İptal</Text>
                </TouchableOpacity>
              </View>
            )}
            <BlurView intensity={40} tint="dark" style={styles.inputWrapper}>
              <TextInput 
                style={styles.input} 
                placeholder="Mesajınızı yazın..." 
                placeholderTextColor="rgba(255,255,255,0.4)"
                value={message}
                onChangeText={setMessage}
                multiline
              />
              <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
                <LinearGradient 
                  colors={[Colors.dark.primary, Colors.dark.secondary]} 
                  style={styles.sendBtnGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <Send size={20} color="#fff" />
                </LinearGradient>
              </TouchableOpacity>
            </BlurView>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  bgImage: {
    flex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(15, 15, 18, 0.85)',
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.08)',
    marginHorizontal: 10,
    marginTop: 5,
    borderRadius: 20,
    overflow: 'hidden',
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  headerInfo: {
    flex: 1,
    marginLeft: 12,
  },
  communityTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#fff',
    letterSpacing: 0.3,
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
    shadowColor: '#10b981',
    shadowRadius: 4,
    shadowOpacity: 0.5,
  },
  onlineText: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.5)',
    fontWeight: '600',
  },
  infoBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chatList: {
    padding: 20,
    paddingTop: 10,
  },
  messageRow: {
    marginBottom: 16,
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
    width: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  avatarTextSmall: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '800',
  },
  bubbleWrapper: {
    maxWidth: '80%',
  },
  myBubbleWrapper: {
    alignItems: 'flex-end',
  },
  otherBubbleWrapper: {
    alignItems: 'flex-start',
  },
  bubble: {
    padding: 12,
    paddingHorizontal: 16,
    borderRadius: 22,
  },
  myBubble: {
    backgroundColor: Colors.dark.primary,
    borderBottomRightRadius: 4,
  },
  otherBubble: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  userName: {
    fontSize: 12,
    fontWeight: '800',
    color: Colors.dark.secondary,
    marginBottom: 4,
  },
  messageText: {
    fontSize: 15,
    lineHeight: 20,
    color: '#fff',
  },
  myText: {
    fontWeight: '500',
  },
  otherText: {
    color: '#E2E8F0',
  },
  messageTime: {
    fontSize: 10,
    marginTop: 4,
    fontWeight: '500',
  },
  myTime: {
    color: 'rgba(255,255,255,0.7)',
    alignSelf: 'flex-end',
  },
  otherTime: {
    color: 'rgba(255,255,255,0.4)',
    alignSelf: 'flex-start',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginHorizontal: 15,
    marginBottom: 20,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    overflow: 'hidden',
  },
  input: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
    maxHeight: 100,
    paddingHorizontal: 12,
  },
  sendBtn: {
    marginLeft: 8,
  },
  sendBtnGradient: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.dark.primary,
    shadowRadius: 6,
    shadowOpacity: 0.4,
  },
  editingBanner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 8,
    backgroundColor: 'rgba(255,255,255,0.05)',
    marginHorizontal: 15,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  editingText: {
    color: Colors.dark.icon,
    fontSize: 12,
  },
  cancelEditText: {
    color: '#ff4444',
    fontSize: 12,
    fontWeight: 'bold',
  },
});
