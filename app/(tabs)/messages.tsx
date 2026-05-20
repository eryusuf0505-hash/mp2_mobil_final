import React, { useState, useEffect, useRef } from 'react';
import { 
  StyleSheet, 
  View, 
  FlatList, 
  TextInput, 
  TouchableOpacity, 
  KeyboardAvoidingView, 
  Platform,
  ActivityIndicator,
  Image,
  Modal,
  StatusBar,
  Alert
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Send, Hash, ChevronLeft, Search, MessageCircle } from 'lucide-react-native';
import { Colors } from '../../constants/theme';
import { MessageBubble } from '../../components/ui/MessageBubble';
import { GradientView } from '../../components/ui/GradientView';
import { ThemedText } from '../../components/themed-text';
import { useAppStore } from '../../src/shared/stores/appStore';
import { messageRepository } from '../../src/features/communities/Message.repository';
import { useRouter } from 'expo-router';

export default function MessagesScreen() {
  const router = useRouter();
  const { joinedCommunities, messages, addMessage, setMessages, editMessage, deleteMessage, user, fetchJoinedCommunities } = useAppStore();
  const [activeCommunityId, setActiveCommunityId] = useState<string | null>(null);
  const [inputText, setInputText] = useState('');
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [editingMessageId, setEditingMessageId] = useState<string | null>(null);
  const flatListRef = useRef<FlatList>(null);

  const activeCommunity = joinedCommunities.find(c => c.id === activeCommunityId);

  // Uygulama açılışında veya sekme değiştiğinde katılım listesini tazele
  useEffect(() => {
    fetchJoinedCommunities();
  }, []);

  // Mesajları getir
  const fetchMessages = async (id: string) => {
    try {
      setLoadingMessages(true);
      const data = await messageRepository.getMessages(id);
      setMessages(id, data as any);
    } catch (error) {
      console.error('Error fetching messages:', error);
    } finally {
      setLoadingMessages(false);
    }
  };

  useEffect(() => {
    if (activeCommunityId) {
      fetchMessages(activeCommunityId);
    }
  }, [activeCommunityId]);

  const handleSendMessage = async () => {
    if (!inputText.trim() || !activeCommunityId || !user) return;

    const content = inputText.trim();
    setInputText('');

    if (editingMessageId) {
      editMessage(activeCommunityId, editingMessageId, content);
      setEditingMessageId(null);
      return;
    }

    // Optimistic UI update
    const tempId = Date.now().toString();
    const newMessage: any = {
      id: tempId,
      content: content,
      sender: user.name,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      communityId: activeCommunityId
    };
    addMessage(activeCommunityId, newMessage);

    try {
      await messageRepository.sendMessage(activeCommunityId, content, user.name);
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  const handleMessagePress = (item: any) => {
    if (item.sender !== user?.name) return;
    Alert.alert(
      'Mesaj Seçenekleri',
      'Ne yapmak istersiniz?',
      [
        { text: 'İptal', style: 'cancel' },
        { 
          text: 'Düzenle', 
          onPress: () => {
            setEditingMessageId(item.id);
            setInputText(item.content);
          }
        },
        { 
          text: 'Sil', 
          style: 'destructive',
          onPress: () => {
            if (activeCommunityId) deleteMessage(activeCommunityId, item.id);
          }
        }
      ]
    );
  };

  // Inbox Item (Topluluk Listesi)
  const renderInboxItem = ({ item }: { item: any }) => (
    <TouchableOpacity 
      style={styles.inboxItem}
      onPress={() => setActiveCommunityId(item.id)}
    >
      <View style={styles.avatarContainer}>
        {item.imageUrl ? (
          <Image source={{ uri: item.imageUrl }} style={styles.avatar} />
        ) : (
          <GradientView style={styles.avatarPlaceholder}>
            <ThemedText style={styles.placeholderText}>{item.name[0]}</ThemedText>
          </GradientView>
        )}
      </View>
      <View style={styles.inboxContent}>
        <View style={styles.inboxHeader}>
          <ThemedText style={styles.communityName}>{item.name}</ThemedText>
          <ThemedText style={styles.timeText}>Şimdi</ThemedText>
        </View>
        <ThemedText style={styles.lastMessage} numberOfLines={1}>
          Sohbete katılmak için dokunun...
        </ThemedText>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        
        {/* Header */}
        <View style={styles.header}>
          <ThemedText type="title" style={styles.headerTitle}>Mesajlar</ThemedText>
          <TouchableOpacity style={styles.searchBtn}>
            <Search size={22} color={Colors.dark.icon} />
          </TouchableOpacity>
        </View>

        {/* Inbox List */}
        <FlatList
          data={joinedCommunities}
          keyExtractor={(item) => item.id}
          renderItem={renderInboxItem}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <View style={styles.emptyIconContainer}>
                <MessageCircle size={48} color={Colors.dark.icon} />
              </View>
              <ThemedText style={styles.emptyTitle}>Henüz Mesaj Yok</ThemedText>
              <ThemedText style={styles.emptySubtitle}>
                Sohbet etmeye başlamak için önce bir topluluğa katılmalısın.
              </ThemedText>
              <TouchableOpacity 
                style={styles.discoverBtn}
                onPress={() => router.push('/communities' as any)}
              >
                <GradientView style={styles.discoverGradient}>
                  <ThemedText style={styles.discoverText}>Toplulukları Keşfet</ThemedText>
                </GradientView>
              </TouchableOpacity>
            </View>
          }
        />

        {/* Chat Modal (Profesyonel Detay Ekranı) */}
        <Modal
          visible={!!activeCommunityId}
          animationType="slide"
          onRequestClose={() => setActiveCommunityId(null)}
        >
          <View style={styles.modalContainer}>
            <StatusBar barStyle="light-content" />
            <SafeAreaView style={styles.chatSafeArea}>
              {/* Chat Header */}
              <View style={styles.chatHeader}>
                <TouchableOpacity onPress={() => setActiveCommunityId(null)} style={styles.backBtn}>
                  <ChevronLeft size={28} color="#FFF" />
                </TouchableOpacity>
                <View style={styles.chatHeaderInfo}>
                  <ThemedText style={styles.chatTitle}>{activeCommunity?.name}</ThemedText>
                  <ThemedText style={styles.chatStatus}>Çevrimiçi</ThemedText>
                </View>
                <View style={{ width: 40 }} />
              </View>

              {/* Message List */}
              <FlatList
                ref={flatListRef}
                data={activeCommunityId ? (messages[activeCommunityId] || []) : []}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                  <MessageBubble 
                    content={item.content}
                    sender={item.sender}
                    isMe={item.sender === user?.name}
                    timestamp={item.timestamp || '12:00'}
                    onPress={() => handleMessagePress(item)}
                  />
                )}
                contentContainerStyle={styles.messageList}
                onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
                ListFooterComponent={loadingMessages ? <ActivityIndicator color={Colors.dark.primary} /> : null}
              />

              {/* Input Area */}
              <KeyboardAvoidingView 
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
              >
                {editingMessageId && (
                  <View style={styles.editingBanner}>
                    <ThemedText style={styles.editingText}>Mesajı Düzenliyorsunuz</ThemedText>
                    <TouchableOpacity onPress={() => { setEditingMessageId(null); setInputText(''); }}>
                      <ThemedText style={styles.cancelEditText}>İptal</ThemedText>
                    </TouchableOpacity>
                  </View>
                )}
                <View style={styles.inputArea}>
                  <View style={styles.inputWrapper}>
                    <TextInput 
                      placeholder="Mesaj yaz..."
                      placeholderTextColor={Colors.dark.icon}
                      style={styles.input}
                      value={inputText}
                      onChangeText={setInputText}
                      multiline
                    />
                    <TouchableOpacity onPress={handleSendMessage} disabled={!inputText.trim()}>
                      <GradientView style={styles.sendBtn}>
                        <Send size={18} color="#FFF" />
                      </GradientView>
                    </TouchableOpacity>
                  </View>
                </View>
              </KeyboardAvoidingView>
            </SafeAreaView>
          </View>
        </Modal>

      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.background,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFF',
  },
  searchBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.05)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  inboxItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
  },
  avatarContainer: {
    width: 60,
    height: 60,
    borderRadius: 20,
    overflow: 'hidden',
    marginRight: 15,
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  avatarPlaceholder: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
  },
  inboxContent: {
    flex: 1,
  },
  inboxHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  communityName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFF',
  },
  timeText: {
    fontSize: 12,
    color: Colors.dark.icon,
  },
  lastMessage: {
    fontSize: 14,
    color: Colors.dark.icon,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 100,
    paddingHorizontal: 40,
  },
  emptyIconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(127, 0, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 10,
  },
  emptySubtitle: {
    fontSize: 14,
    color: Colors.dark.icon,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 30,
  },
  discoverBtn: {
    width: '100%',
    height: 54,
    borderRadius: 16,
    overflow: 'hidden',
  },
  discoverGradient: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  discoverText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: Colors.dark.background,
  },
  chatSafeArea: {
    flex: 1,
  },
  chatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
  },
  backBtn: {
    padding: 5,
  },
  chatHeaderInfo: {
    alignItems: 'center',
  },
  chatTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFF',
  },
  chatStatus: {
    fontSize: 12,
    color: Colors.dark.secondary,
    marginTop: 2,
  },
  messageList: {
    padding: 15,
  },
  inputArea: {
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.05)',
    backgroundColor: Colors.dark.background,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.dark.cardBackground,
    borderRadius: 24,
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  input: {
    flex: 1,
    color: '#FFF',
    fontSize: 15,
    maxHeight: 100,
  },
  sendBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  editingBanner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: 'rgba(255,255,255,0.05)',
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
