import React, { useState, useEffect, useCallback } from 'react';
import { 
  StyleSheet, 
  View, 
  FlatList, 
  ActivityIndicator,
  RefreshControl,
  TouchableOpacity
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Plus } from 'lucide-react-native';
import { Colors } from '../../constants/theme';
import { CommunityCard } from '../../components/ui/CommunityCard';
import { GradientView } from '../../components/ui/GradientView';
import { ThemedText } from '../../components/themed-text';
import { communityRepository, ICommunity } from '../../src/features/communities/Community.repository';
import { useAppStore } from '../../src/shared/stores/appStore';
import { useRouter, useFocusEffect } from 'expo-router';

export default function CommunitiesScreen() {
  const router = useRouter();
  const [communities, setCommunities] = useState<ICommunity[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  
  const { joinedCommunities, joinCommunity, fetchJoinedCommunities } = useAppStore();

  const fetchCommunities = async () => {
    try {
      setLoading(true);
      await fetchJoinedCommunities(); // Katılınanları yükle
      const data = await communityRepository.get_many();
      setCommunities(data);
    } catch (error) {
      console.error('Error fetching communities:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchCommunities();
    }, [])
  );

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchCommunities();
  }, []);

  const handleJoin = async (community: ICommunity) => {
    await joinCommunity(community);
  };

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        
        {/* Header */}
        <View style={styles.header}>
          <View>
            <ThemedText style={styles.subtitle}>Topluluklar</ThemedText>
            <ThemedText type="title" style={styles.title}>Gruplara Katıl</ThemedText>
          </View>
          <TouchableOpacity style={styles.addBtn}>
            <GradientView style={styles.addGradient}>
              <Plus size={24} color="#FFF" />
            </GradientView>
          </TouchableOpacity>
        </View>

        {/* Community List */}
        <FlatList
          data={communities}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <CommunityCard 
              name={item.name}
              description={item.description}
              image={item.imageUrl}
              memberCount={item.members?.length || 0}
              isJoined={joinedCommunities.some(c => c.id === item.id)}
              onJoin={() => handleJoin(item)}
              onPress={() => router.push(`/communities/${item.id}` as any)}
            />
          )}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Colors.dark.primary} />
          }
          ListFooterComponent={loading && !refreshing ? <ActivityIndicator size="large" color={Colors.dark.primary} style={{ marginTop: 20 }} /> : null}
          ListEmptyComponent={
            !loading ? (
              <View style={styles.emptyContainer}>
                <ThemedText style={styles.emptyText}>Henüz topluluk bulunmuyor.</ThemedText>
              </View>
            ) : null
          }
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
    marginBottom: 25,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.dark.icon,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFF',
  },
  addBtn: {
    width: 48,
    height: 48,
    borderRadius: 16,
    overflow: 'hidden',
  },
  addGradient: {
    justifyContent: 'center',
    alignItems: 'center',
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
