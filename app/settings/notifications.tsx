import React from 'react';
import { StyleSheet, View, Text, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';
import { Bell, ArrowLeft, Calendar, Users, MessageSquare } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { GlowBackground } from '../../src/shared/components/GlowBackground';

const MOCK_NOTIFICATIONS = [
  { 
    id: '1', 
    title: 'Yaklaşan Etkinlik Hatırlatıcısı', 
    message: 'Katıldığın "Yaz Konseri" 2 saat sonra başlıyor!', 
    time: '2sa önce',
    icon: <Calendar size={20} color="#3b82f6" />,
    color: '#3b82f6'
  },
  { 
    id: '2', 
    title: 'Yeni Üye Katıldı', 
    message: 'Teknoloji Topluluğu grubuna 5 yeni üye katıldı.', 
    time: '5sa önce',
    icon: <Users size={20} color="#8b5cf6" />,
    color: '#8b5cf6'
  },
  { 
    id: '3', 
    title: 'Mesajınız Var', 
    message: 'Etkinlik organizatöründen yeni bir mesaj aldınız.', 
    time: '1g önce',
    icon: <MessageSquare size={20} color="#10b981" />,
    color: '#10b981'
  },
];

export default function NotificationsScreen() {
  const router = useRouter();

  const renderItem = ({ item }: any) => (
    <BlurView intensity={20} tint="light" style={styles.notifCard}>
      <View style={[styles.iconBox, { backgroundColor: item.color + '20' }]}>
        {item.icon}
      </View>
      <View style={styles.content}>
        <View style={styles.notifHeader}>
          <Text style={styles.notifTitle}>{item.title}</Text>
          <Text style={styles.notifTime}>{item.time}</Text>
        </View>
        <Text style={styles.notifMessage}>{item.message}</Text>
      </View>
    </BlurView>
  );

  return (
    <View style={styles.container}>
      <GlowBackground />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <ArrowLeft size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Bildirimler</Text>
        </View>

        <FlatList
          data={MOCK_NOTIFICATIONS}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <Text style={styles.emptyText}>Henüz bir bildiriminiz bulunmuyor.</Text>
          }
        />
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 25,
    paddingTop: 10,
    gap: 15,
    marginBottom: 20,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: '#fff',
    letterSpacing: -1,
  },
  list: {
    paddingHorizontal: 25,
    paddingBottom: 50,
  },
  notifCard: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 24,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    overflow: 'hidden',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    marginLeft: 15,
  },
  notifHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  notifTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#fff',
  },
  notifTime: {
    fontSize: 12,
    color: '#94a3b8',
    fontWeight: '600',
  },
  notifMessage: {
    fontSize: 14,
    color: '#cbd5e1',
    lineHeight: 20,
    fontWeight: '500',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 50,
    color: '#94a3b8',
    fontSize: 16,
  },
});
