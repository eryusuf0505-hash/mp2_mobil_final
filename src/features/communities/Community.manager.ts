import { BaseManager } from '../../base/BaseManager';
import { ICommunity, communityRepository } from './Community.repository';

export class CommunityManager extends BaseManager<ICommunity> {
  constructor() {
    super(communityRepository);
  }

  async joinCommunity(communityId: string, userId: string) {
    try {
      // Burada backend'deki addMember mantığına benzer bir işlem yapabiliriz
      return await this.repository.patch(communityId, {
        $push: { members: userId }
      } as any);
    } catch (error) {
      console.error('joinCommunity Hatası:', error);
      throw error;
    }
  }
}

export const communityManager = new CommunityManager();
