import { create } from 'zustand';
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
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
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
      // Backend'de kullanıcıya özel katılım listesi uç noktası varsayımıyla (Gelecekte genişletilebilir)
      const allCommunities = await communityRepository.get_many();
      // Simülasyon: Kullanıcının ID'si members listesinde olanları filtrele
      const joined = allCommunities.filter(c => c.members?.includes('user_123'));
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
      // API call (Backend expectation: POST /communities/:id/join)
      await communityRepository.patch(community.id, { 
        members: [...(community.members || []), 'user_123'] 
      } as any);
      
      set({ 
        joinedCommunities: [...joinedCommunities, { ...community, members: [...(community.members || []), 'user_123'] }],
        isLoading: false 
      });
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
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

  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
}));
