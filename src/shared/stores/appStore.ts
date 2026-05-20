import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { communityRepository, ICommunity } from '../../features/communities/Community.repository';

interface Message {
  id: string;
  sender: string;
  content: string;
  timestamp: string;
  communityId: string;
}

interface AppState {
  user: { id: string; name: string; email: string } | null;
  joinedCommunities: ICommunity[];
  messages: Record<string, Message[]>; // communityId -> messages[]
  isLoading: boolean;
  error: string | null;

  // Actions
  setUser: (user: any) => void;
  setJoinedCommunities: (communities: ICommunity[]) => void;
  fetchJoinedCommunities: () => Promise<void>;
  joinCommunity: (community: ICommunity) => Promise<void>;
  addMessage: (communityId: string, message: Message) => void;
  setMessages: (communityId: string, messages: Message[]) => void;
  editMessage: (communityId: string, messageId: string, content: string) => void;
  deleteMessage: (communityId: string, messageId: string) => void;
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      user: { id: 'user_123', name: 'Yasin', email: 'yasin@example.com' },
      joinedCommunities: [],
      messages: {},
      isLoading: false,
      error: null,

      setUser: (user) => set({ user }),
      
      setJoinedCommunities: (communities) => set({ joinedCommunities: communities }),

      fetchJoinedCommunities: async () => {
        set({ isLoading: true });
        try {
          const allCommunities = await communityRepository.get_many();
          const joined = allCommunities.filter((c: ICommunity) => c.members?.includes('user_123'));
          set({ joinedCommunities: joined, isLoading: false });
        } catch (error: any) {
          set({ error: error.message, isLoading: false });
        }
      },

      joinCommunity: async (community) => {
        const { joinedCommunities } = get();
        if (joinedCommunities.some(c => c.id === community.id)) return;

        set({ isLoading: true });
        try {
          // Backend'e de bildir
          await communityRepository.patch(community.id, { 
            members: [...(community.members || []), 'user_123'] 
          } as any);
          
          set({ 
            joinedCommunities: [...joinedCommunities, { ...community, members: [...(community.members || []), 'user_123'] }],
            isLoading: false 
          });
        } catch (error: any) {
          // Fallback: Ağ hatası olsa bile yerel olarak katılmış say
          set({ 
            joinedCommunities: [...joinedCommunities, { ...community, members: [...(community.members || []), 'user_123'] }],
            error: error.message, 
            isLoading: false 
          });
        }
      },

      addMessage: (communityId, message) => set((state) => ({
        messages: {
          ...state.messages,
          [communityId]: [...(state.messages[communityId] || []), message]
        }
      })),

      setMessages: (communityId, messages) => set((state) => ({
        messages: {
          ...state.messages,
          [communityId]: messages
        }
      })),

      editMessage: (communityId, messageId, content) => set((state) => ({
        messages: {
          ...state.messages,
          [communityId]: (state.messages[communityId] || []).map(m => 
            m.id === messageId ? { ...m, content } : m
          )
        }
      })),

      deleteMessage: (communityId, messageId) => set((state) => ({
        messages: {
          ...state.messages,
          [communityId]: (state.messages[communityId] || []).filter(m => m.id !== messageId)
        }
      })),

      setLoading: (isLoading) => set({ isLoading }),
      setError: (error) => set({ error }),
    }),
    {
      name: 'app-storage', // AsyncStorage key
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ 
        joinedCommunities: state.joinedCommunities,
        messages: state.messages
      }), // Sadece bu verileri kaydet
    }
  )
);
