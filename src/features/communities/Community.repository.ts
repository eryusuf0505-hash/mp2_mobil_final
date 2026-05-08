import { BaseRepository } from '../../base/BaseRepository';

export interface ICommunity {
  id: string;
  name: string;
  description: string;
  owner: string;
  members: string[];
  category: string;
  imageUrl?: string;
}

export class CommunityRepository extends BaseRepository<ICommunity> {
  constructor() {
    super('/communities');
  }
}

export const communityRepository = new CommunityRepository();
