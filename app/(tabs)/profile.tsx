import React from 'react';
import { StyleSheet, View, TouchableOpacity, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';
import { 
  User, 
  Settings, 
  Calendar, 
  Users, 
  Lock, 
  Bell, 
  LogOut,
  ChevronRight,
  Heart,
  Shield
} from 'lucide-react-native';
import { Colors } from '../../constants/theme';
import { GradientView } from '../../components/ui/GradientView';
import { ThemedText } from '../../components/themed-text';
import { useAppStore } from '../../src/shared/stores/appStore';

import { useRouter } from 'expo-router';

export default function ProfileScreen() {
  const { user, joinedCommunities } = useAppStore();
  const router = useRouter();

  const stats = [
    { label: 'Etkinlik', value: '12', icon: <Calendar size={18} color={Colors.dark.primary} /> },
    { label: 'Topluluk', value: joinedCommunities.length.toString(), icon: <Users size={18} color={Colors.dark.secondary} /> },
    { label: 'Favori', value: '8', icon: <Heart size={18} color={Colors.dark.accent} /> }
  ];

  const MenuSection = ({ title, items }: any) => (
    <View style={styles.section}>
      <ThemedText style={styles.sectionTitle}>{title}</ThemedText>
      <View style={styles.menuContainer}>
        {items.map((item: any, index: number) => (
          <TouchableOpacity 
            key={index} 
            style={[styles.menuItem, index === items.length - 1 && { borderBottomWidth: 0 }]}
            onPress={item.onPress}
          >
            <View style={[styles.iconBox, { backgroundColor: 'rgba(255,255,255,0.05)' }]}>
              {item.icon}
            </View>
            <ThemedText style={styles.menuText}>{item.label}</ThemedText>
            <ChevronRight size={18} color={Colors.dark.icon} />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          
          {/* Header */}
          <View style={styles.header}>
            <ThemedText type="title" style={styles.headerTitle}>Profil</ThemedText>
            <TouchableOpacity style={styles.settingsBtn}>
              <Settings size={22} color="#FFF" />
            </TouchableOpacity>
          </View>

          {/* User Info Card */}
          <View style={styles.userCardContainer}>
            <BlurView intensity={20} tint="dark" style={styles.userCard}>
              <GradientView style={styles.avatar}>
                <ThemedText style={styles.avatarText}>{user?.name.charAt(0) || 'Y'}</ThemedText>
              </GradientView>
              <View style={styles.userDetails}>
                <ThemedText type="subtitle" style={styles.userName}>{user?.name || 'Kullanıcı'}</ThemedText>
                <View style={styles.roleTag}>
                  <ThemedText style={styles.roleText}>ÜYE</ThemedText>
                </View>
              </View>
            </BlurView>
          </View>

          {/* Stats */}
          <View style={styles.statsContainer}>
            {stats.map((stat, i) => (
              <View key={i} style={styles.statBox}>
                <View style={styles.statIcon}>{stat.icon}</View>
                <ThemedText style={styles.statValue}>{stat.value}</ThemedText>
                <ThemedText style={styles.statLabel}>{stat.label}</ThemedText>
              </View>
            ))}
          </View>

          {/* Menu Sections */}
          <MenuSection 
            title="Hesabım" 
            items={[
              { label: 'Profil Bilgilerim', icon: <User size={20} color={Colors.dark.primary} /> },
              { label: 'Katıldığım Etkinlikler', icon: <Calendar size={20} color={Colors.dark.secondary} /> },
              { label: 'Favorilerim', icon: <Heart size={20} color={Colors.dark.accent} /> }
            ]}
          />

          <MenuSection 
            title="Güvenlik & Ayarlar" 
            items={[
              { label: 'Admin Paneli', icon: <Shield size={20} color="#8b5cf6" />, onPress: () => router.push('/admin' as any) },
              { label: 'Şifre Değiştir', icon: <Lock size={20} color="#10b981" /> },
              { label: 'Bildirimler', icon: <Bell size={20} color="#f59e0b" /> },
              { label: 'Uygulama Ayarları', icon: <Settings size={20} color="#6366f1" /> }
            ]}
          />

          <TouchableOpacity style={styles.logoutBtn}>
            <LogOut size={20} color="#ef4444" />
            <ThemedText style={styles.logoutText}>Çıkış Yap</ThemedText>
          </TouchableOpacity>

        </ScrollView>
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
  scroll: {
    paddingBottom: 120,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    marginBottom: 25,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFF',
  },
  settingsBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.05)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  userCardContainer: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  userCard: {
    padding: 20,
    borderRadius: 24,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.03)',
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
  },
  userDetails: {
    marginLeft: 16,
  },
  userName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFF',
  },
  roleTag: {
    marginTop: 4,
    paddingHorizontal: 8,
    paddingVertical: 2,
    backgroundColor: 'rgba(127, 0, 255, 0.1)',
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  roleText: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.dark.primary,
    textTransform: 'uppercase',
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 10,
  },
  statBox: {
    flex: 1,
    padding: 16,
    borderRadius: 20,
    backgroundColor: Colors.dark.cardBackground,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.dark.border,
  },
  statIcon: {
    marginBottom: 8,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FFF',
  },
  statLabel: {
    fontSize: 12,
    color: Colors.dark.icon,
    marginTop: 2,
  },
  section: {
    marginTop: 25,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.dark.icon,
    marginBottom: 12,
    marginLeft: 4,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  menuContainer: {
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: Colors.dark.cardBackground,
    borderWidth: 1,
    borderColor: Colors.dark.border,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuText: {
    flex: 1,
    marginLeft: 12,
    fontSize: 15,
    fontWeight: '500',
    color: '#EEE',
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 35,
    marginHorizontal: 20,
    padding: 16,
    borderRadius: 18,
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    gap: 10,
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.2)',
  },
  logoutText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#ef4444',
  },
});
