import React, { useState, useEffect, useCallback } from 'react';
import { 
  StyleSheet, 
  View, 
  FlatList, 
  TextInput, 
  ScrollView, 
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
  StatusBar
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, Filter as FilterIcon } from 'lucide-react-native';
import { BlurView } from 'expo-blur';
import { useRouter } from 'expo-router';
import { Colors } from '../../constants/theme';
import { EventCard } from '../../components/ui/EventCard';
import { GradientView } from '../../components/ui/GradientView';
import { DropdownSelector } from '../../components/ui/DropdownSelector';
import { ThemedText } from '../../components/themed-text';
import { eventRepository, IEvent } from '../../src/features/events/Event.repository';

const CATEGORIES = ['Tümü', 'Konser', 'Seminer', 'Spor', 'Teknoloji', 'Sanat', 'Oyun'];
const CITIES = [
  'Tümü', 'Adana', 'Adıyaman', 'Afyonkarahisar', 'Ağrı', 'Amasya', 'Ankara', 'Antalya', 'Artvin', 'Aydın', 
  'Balıkesir', 'Bilecik', 'Bingöl', 'Bitlis', 'Bolu', 'Burdur', 'Bursa', 'Çanakkale', 'Çankırı', 'Çorum', 
  'Denizli', 'Diyarbakır', 'Edirne', 'Elazığ', 'Erzincan', 'Erzurum', 'Eskişehir', 'Gaziantep', 'Giresun', 
  'Gümüşhane', 'Hakkari', 'Hatay', 'Isparta', 'Mersin', 'İstanbul', 'İzmir', 'Kars', 'Kastamonu', 'Kayseri', 
  'Kırklareli', 'Kırşehir', 'Kocaeli', 'Konya', 'Kütahya', 'Malatya', 'Manisa', 'Kahramanmaraş', 'Mardin', 
  'Muğla', 'Muş', 'Nevşehir', 'Niğde', 'Ordu', 'Rize', 'Sakarya', 'Samsun', 'Siirt', 'Sinop', 'Sivas', 
  'Tekirdağ', 'Tokat', 'Trabzon', 'Tunceli', 'Şanlıurfa', 'Uşak', 'Van', 'Yozgat', 'Zonguldak', 'Aksaray', 
  'Bayburt', 'Karaman', 'Kırıkkale', 'Batman', 'Şırnak', 'Bartın', 'Ardahan', 'Iğdır', 'Yalova', 'Karabük', 
  'Kilis', 'Osmaniye', 'Düzce'
];

export default function ExploreScreen() {
  const router = useRouter();
  const [events, setEvents] = useState<IEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tümü');
  const [selectedCity, setSelectedCity] = useState('Tümü');

  const MOCK_EVENTS: IEvent[] = [
    { id: 'm1', name: 'Afterlife İstanbul 2024', category: 'Konser', city: 'İstanbul', date: '2024-09-15', price: 1200, imageUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745' },
    { id: 'm2', name: 'Tech Summit Ankara', category: 'Teknoloji', city: 'Ankara', date: '2024-11-05', price: 0, imageUrl: 'https://images.unsplash.com/photo-1540575861501-7ad0582373f0' },
    { id: 'm3', name: 'Pist Günleri', category: 'Spor', city: 'İstanbul', date: '2024-10-20', price: 500, imageUrl: 'https://images.unsplash.com/photo-1541890289-b86df5bafd81' },
    { id: 'm4', name: 'Sanat Galerisi Açılışı', category: 'Sanat', city: 'İzmir', date: '2024-12-01', price: 0, imageUrl: 'https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8' },
  ];

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const data = await eventRepository.get_many();
      setEvents([...MOCK_EVENTS, ...data]); // Örnek verilerle API verilerini birleştir
    } catch (error) {
      console.error('Error fetching events:', error);
      setEvents(MOCK_EVENTS); // Hata olursa en azından örnek verileri göster
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchEvents();
  }, []);

  const filteredEvents = events.filter(event => {
    const eventCategory = (event.category || '').toLowerCase();
    const selectedCat = selectedCategory.toLowerCase();
    const eventCity = (event.city || '').toLowerCase();
    const selectedCit = selectedCity.toLowerCase();

    const matchesCategory = selectedCategory === 'Tümü' || eventCategory === selectedCat;
    const matchesCity = selectedCity === 'Tümü' || eventCity === selectedCit;
    
    const name = (event.name || '').toLowerCase();
    const city = eventCity;
    const searchLower = search.toLowerCase();
    
    const matchesSearch = name.includes(searchLower) || city.includes(searchLower);
                         
    return matchesCategory && matchesCity && matchesSearch;
  });

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        
        {/* Header */}
        <View style={styles.header}>
          <View>
            <ThemedText style={styles.greeting}>Keşfet</ThemedText>
            <ThemedText type="title" style={styles.appName}>Etkinlikler</ThemedText>
          </View>
          <TouchableOpacity style={styles.filterBtn}>
            <GradientView style={styles.filterGradient}>
              <FilterIcon size={20} color="#FFF" />
            </GradientView>
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchSection}>
          <BlurView intensity={20} tint="dark" style={styles.searchBar}>
            <Search size={18} color={Colors.dark.icon} />
            <TextInput 
              placeholder="Etkinlik veya şehir ara..."
              placeholderTextColor={Colors.dark.icon}
              style={styles.searchInput}
              value={search}
              onChangeText={setSearch}
            />
          </BlurView>
        </View>

        {/* Dropdown Filters */}
        <View style={styles.filtersContainer}>
          <DropdownSelector 
            label="Kategori"
            options={CATEGORIES}
            selectedOption={selectedCategory}
            onSelect={setSelectedCategory}
          />
          <View style={{ width: 12 }} />
          <DropdownSelector 
            label="Şehir"
            options={CITIES}
            selectedOption={selectedCity}
            onSelect={setSelectedCity}
          />
        </View>

        {/* Event List */}
        <FlatList
          data={filteredEvents}
          keyExtractor={(item: any, index) => item.id || item._id || index.toString()}
          renderItem={({ item }) => (
            <EventCard 
              title={item.name}
              image={item.imageUrl || 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4'}
              date={new Date(item.date).toLocaleDateString('tr-TR')}
              city={item.city}
              price={item.price || 0}
              category={item.category}
              onPress={() => router.push(`/checkout/${item.id}` as any)}
            />
          )}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Colors.dark.primary} />
          }
          ListEmptyComponent={
            !loading ? (
              <View style={styles.emptyContainer}>
                <ThemedText style={styles.emptyText}>Etkinlik bulunamadı.</ThemedText>
              </View>
            ) : null
          }
          ListFooterComponent={loading && !refreshing ? <ActivityIndicator size="large" color={Colors.dark.primary} style={{ marginTop: 20 }} /> : null}
        />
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
  greeting: {
    fontSize: 14,
    color: Colors.dark.icon,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  appName: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFF',
  },
  filterBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    overflow: 'hidden',
  },
  filterGradient: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    height: 50,
    borderRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    color: '#FFF',
    fontSize: 16,
  },
  filtersContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  filterScroll: {
    paddingHorizontal: 20,
    gap: 10,
  },
  filterItem: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  filterItemActive: {
    backgroundColor: Colors.dark.primary,
    borderColor: Colors.dark.primary,
  },
  filterText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.dark.icon,
  },
  filterTextActive: {
    color: '#FFF',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 50,
  },
  emptyText: {
    color: Colors.dark.icon,
  },
});
