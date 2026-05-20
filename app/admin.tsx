import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  View, 
  ScrollView, 
  TouchableOpacity, 
  TextInput,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Trash2, Plus, ChevronLeft } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { Colors } from '../constants/theme';
import { ThemedText } from '../components/themed-text';
import { GradientView } from '../components/ui/GradientView';
import { Dropdown } from '../src/components/ui/Dropdown';
import { TURKEY_PROVINCES, CATEGORIES } from '../constants/data';
import { eventRepository, IEvent } from '../src/features/events/Event.repository';
import { communityRepository, ICommunity } from '../src/features/communities/Community.repository';
import { useAppStore } from '../src/shared/stores/appStore';
import DateTimePicker from '@react-native-community/datetimepicker';

export default function AdminPanelScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'events' | 'communities'>('events');
  const [loading, setLoading] = useState(false);

  // Data states
  const [events, setEvents] = useState<IEvent[]>([]);
  const [communities, setCommunities] = useState<ICommunity[]>([]);
  const { fetchJoinedCommunities } = useAppStore(); // Topluluk silindiğinde store'u da güncelleyelim diye

  // Form states - Event
  const [eventName, setEventName] = useState('');
  const [eventDesc, setEventDesc] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventCity, setEventCity] = useState('');
  const [eventCategory, setEventCategory] = useState('');
  const [eventIban, setEventIban] = useState('');
  const [eventImage, setEventImage] = useState('');
  
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [dateObject, setDateObject] = useState(new Date());

  const onChangeDate = (event: any, selectedDate?: Date) => {
    const currentDate = selectedDate || dateObject;
    setShowDatePicker(Platform.OS === 'ios');
    setDateObject(currentDate);
    
    if (selectedDate) {
      const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' };
      setEventDate(currentDate.toLocaleDateString('tr-TR', options));
    }
  };

  // Form states - Community
  const [commName, setCommName] = useState('');
  const [commDesc, setCommDesc] = useState('');
  const [commCity, setCommCity] = useState('');
  const [commCategory, setCommCategory] = useState('');
  const [commImage, setCommImage] = useState('');

  const fetchData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'events') {
        const data = await eventRepository.get_many();
        setEvents(data);
      } else {
        const data = await communityRepository.get_many();
        setCommunities(data);
      }
    } catch (error: any) {
      Alert.alert('Hata', error.friendlyMessage || 'Veriler yüklenemedi.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  // --- EVENTS ---
  const handleAddEvent = async () => {
    if (!eventName || !eventDesc || !eventDate || !eventCity || !eventCategory) {
      Alert.alert('Hata', 'Lütfen IBAN ve Resim dışındaki tüm alanları doldurun.');
      return;
    }
    setLoading(true);
    try {
      await eventRepository.create({
        name: eventName,
        description: eventDesc,
        date: eventDate,
        city: eventCity,
        category: eventCategory,
        iban: eventIban,
        imageUrl: eventImage || undefined
      });
      Alert.alert('Başarılı', 'Etkinlik eklendi!');
      // Reset form
      setEventName(''); setEventDesc(''); setEventDate('');
      setEventCity(''); setEventCategory(''); setEventIban(''); setEventImage('');
      fetchData();
    } catch (error: any) {
      Alert.alert('Hata', 'Etkinlik eklenemedi.');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteEvent = async (id: string) => {
    Alert.alert('Emin misiniz?', 'Bu etkinliği silmek istediğinize emin misiniz?', [
      { text: 'İptal', style: 'cancel' },
      { text: 'Sil', style: 'destructive', onPress: async () => {
        setLoading(true);
        try {
          await eventRepository.hard_delete(id);
          fetchData();
        } catch (error) {
          Alert.alert('Hata', 'Silinemedi.');
        } finally {
          setLoading(false);
        }
      }}
    ]);
  };

  // --- COMMUNITIES ---
  const handleAddCommunity = async () => {
    if (!commName || !commDesc || !commCity || !commCategory) {
      Alert.alert('Hata', 'Lütfen tüm zorunlu alanları doldurun.');
      return;
    }
    setLoading(true);
    try {
      await communityRepository.create({
        name: commName,
        description: commDesc,
        city: commCity,
        category: commCategory,
        imageUrl: commImage || undefined
      });
      Alert.alert('Başarılı', 'Topluluk eklendi!');
      // Reset form
      setCommName(''); setCommDesc(''); setCommCity(''); setCommCategory(''); setCommImage('');
      fetchData();
    } catch (error: any) {
      Alert.alert('Hata', 'Topluluk eklenemedi.');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCommunity = async (id: string) => {
    Alert.alert('Emin misiniz?', 'Bu topluluğu silmek istediğinize emin misiniz?', [
      { text: 'İptal', style: 'cancel' },
      { text: 'Sil', style: 'destructive', onPress: async () => {
        setLoading(true);
        try {
          await communityRepository.hard_delete(id);
          await fetchJoinedCommunities(); // Belki sildiğimiz topluluğa üyeydik, store'u yenile
          fetchData();
        } catch (error) {
          Alert.alert('Hata', 'Silinemedi.');
        } finally {
          setLoading(false);
        }
      }}
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <ChevronLeft size={28} color="#FFF" />
        </TouchableOpacity>
        <ThemedText type="title" style={styles.title}>Admin Paneli</ThemedText>
        <View style={{ width: 28 }} />
      </View>

      {/* Tabs */}
      <View style={styles.tabContainer}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'events' && styles.activeTab]}
          onPress={() => setActiveTab('events')}
        >
          <ThemedText style={[styles.tabText, activeTab === 'events' && styles.activeTabText]}>
            Etkinlikler
          </ThemedText>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'communities' && styles.activeTab]}
          onPress={() => setActiveTab('communities')}
        >
          <ThemedText style={[styles.tabText, activeTab === 'communities' && styles.activeTabText]}>
            Topluluklar
          </ThemedText>
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView 
        style={{ flex: 1 }} 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          
          {loading && <ActivityIndicator size="large" color={Colors.dark.primary} style={{ margin: 20 }} />}

          {/* --- EVENTS CONTENT --- */}
          {activeTab === 'events' && (
            <View>
              <View style={styles.formCard}>
                <ThemedText style={styles.formTitle}>Yeni Etkinlik Ekle</ThemedText>
                
                <TextInput style={styles.input} placeholder="Etkinlik Adı *" placeholderTextColor={Colors.dark.icon} value={eventName} onChangeText={setEventName} />
                <TextInput style={styles.input} placeholder="Açıklama *" placeholderTextColor={Colors.dark.icon} value={eventDesc} onChangeText={setEventDesc} multiline />
                <TouchableOpacity onPress={() => setShowDatePicker(true)} activeOpacity={0.8}>
                  <View pointerEvents="none">
                    <TextInput 
                      style={styles.input} 
                      placeholder="Tarih (Örn: 24 Mayıs 2024) *" 
                      placeholderTextColor={Colors.dark.icon} 
                      value={eventDate} 
                      editable={false} 
                    />
                  </View>
                </TouchableOpacity>
                {showDatePicker && (
                  <DateTimePicker
                    value={dateObject}
                    mode="date"
                    display="default"
                    onChange={onChangeDate}
                  />
                )}
                <TextInput style={styles.input} placeholder="IBAN (Bilet/Bağış için)" placeholderTextColor={Colors.dark.icon} value={eventIban} onChangeText={setEventIban} />
                <TextInput style={styles.input} placeholder="Resim URL (Opsiyonel)" placeholderTextColor={Colors.dark.icon} value={eventImage} onChangeText={setEventImage} />
                
                <Dropdown label="Şehir *" data={TURKEY_PROVINCES} value={eventCity} onSelect={setEventCity} placeholder="Şehir Seçin" />
                <Dropdown label="Kategori *" data={CATEGORIES} value={eventCategory} onSelect={setEventCategory} placeholder="Kategori Seçin" />

                <TouchableOpacity style={styles.submitBtn} onPress={handleAddEvent} disabled={loading}>
                  <GradientView style={styles.submitGradient}>
                    <Plus size={20} color="#FFF" style={{ marginRight: 8 }} />
                    <ThemedText style={styles.submitText}>Etkinlik Ekle</ThemedText>
                  </GradientView>
                </TouchableOpacity>
              </View>

              <ThemedText style={styles.sectionTitle}>Mevcut Etkinlikler</ThemedText>
              {events.map((event) => (
                <View key={event.id || event._id} style={styles.listItem}>
                  <View style={{ flex: 1 }}>
                    <ThemedText style={styles.itemTitle}>{event.name}</ThemedText>
                    <ThemedText style={styles.itemSubtitle}>{event.city} - {event.category}</ThemedText>
                  </View>
                  <TouchableOpacity onPress={() => handleDeleteEvent(event.id || event._id)} style={styles.deleteBtn}>
                    <Trash2 size={20} color="#ff4444" />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          )}

          {/* --- COMMUNITIES CONTENT --- */}
          {activeTab === 'communities' && (
            <View>
              <View style={styles.formCard}>
                <ThemedText style={styles.formTitle}>Yeni Topluluk Ekle</ThemedText>
                
                <TextInput style={styles.input} placeholder="Topluluk Adı *" placeholderTextColor={Colors.dark.icon} value={commName} onChangeText={setCommName} />
                <TextInput style={styles.input} placeholder="Açıklama *" placeholderTextColor={Colors.dark.icon} value={commDesc} onChangeText={setCommDesc} multiline />
                <TextInput style={styles.input} placeholder="Resim URL (Opsiyonel)" placeholderTextColor={Colors.dark.icon} value={commImage} onChangeText={setCommImage} />
                
                <Dropdown label="Şehir *" data={TURKEY_PROVINCES} value={commCity} onSelect={setCommCity} placeholder="Şehir Seçin" />
                <Dropdown label="Kategori *" data={CATEGORIES} value={commCategory} onSelect={setCommCategory} placeholder="Kategori Seçin" />

                <TouchableOpacity style={styles.submitBtn} onPress={handleAddCommunity} disabled={loading}>
                  <GradientView style={styles.submitGradient}>
                    <Plus size={20} color="#FFF" style={{ marginRight: 8 }} />
                    <ThemedText style={styles.submitText}>Topluluk Ekle</ThemedText>
                  </GradientView>
                </TouchableOpacity>
              </View>

              <ThemedText style={styles.sectionTitle}>Mevcut Topluluklar</ThemedText>
              {communities.map((comm) => (
                <View key={comm.id} style={styles.listItem}>
                  <View style={{ flex: 1 }}>
                    <ThemedText style={styles.itemTitle}>{comm.name}</ThemedText>
                    <ThemedText style={styles.itemSubtitle}>{comm.city || 'Genel'} - {comm.category || 'Genel'}</ThemedText>
                  </View>
                  <TouchableOpacity onPress={() => handleDeleteCommunity(comm.id)} style={styles.deleteBtn}>
                    <Trash2 size={20} color="#ff4444" />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          )}

          <View style={{ height: 50 }} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.dark.background },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 15, paddingVertical: 15,
  },
  backBtn: { padding: 5 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#FFF' },
  tabContainer: {
    flexDirection: 'row', marginHorizontal: 20, marginBottom: 15,
    backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 12, padding: 4
  },
  tab: {
    flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 8
  },
  activeTab: { backgroundColor: Colors.dark.primary },
  tabText: { color: Colors.dark.icon, fontWeight: '600' },
  activeTabText: { color: '#FFF' },
  content: { paddingHorizontal: 20 },
  formCard: {
    backgroundColor: 'rgba(255,255,255,0.02)', padding: 20, borderRadius: 20,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)', marginBottom: 25
  },
  formTitle: { fontSize: 18, fontWeight: 'bold', color: '#FFF', marginBottom: 20 },
  input: {
    backgroundColor: Colors.dark.cardBackground, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)',
    borderRadius: 12, paddingHorizontal: 15, paddingVertical: 15, color: '#FFF', marginBottom: 15, fontSize: 15
  },
  submitBtn: { borderRadius: 12, overflow: 'hidden', marginTop: 10 },
  submitGradient: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 15
  },
  submitText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#FFF', marginBottom: 15, marginTop: 10 },
  listItem: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.dark.cardBackground,
    padding: 15, borderRadius: 12, marginBottom: 10, borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)'
  },
  itemTitle: { fontSize: 16, fontWeight: 'bold', color: '#FFF', marginBottom: 4 },
  itemSubtitle: { fontSize: 13, color: Colors.dark.icon },
  deleteBtn: { padding: 10, backgroundColor: 'rgba(255, 68, 68, 0.1)', borderRadius: 8 }
});
