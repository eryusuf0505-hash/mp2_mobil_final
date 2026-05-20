import { BaseRepository } from '../../base/BaseRepository';
import { eventService } from './services/eventService';

export interface IEvent {
  id: string;
  name: string;
  description?: string;
  date: string;
  city: string;
  category: string;
  imageUrl?: string;
  organizer?: string;
  participants?: string[];
  price?: number;
}

export class EventRepository extends BaseRepository<IEvent> {
  constructor() {
    super('/events');
  }

  // Özel metodlar gerekirse buraya eklenebilir.
  // get_many, get_one, create, patch, soft_delete, hard_delete artık BaseRepository'den geliyor.

  // Servis katmanıyla uyum için (eğer direkt repository üzerinden çağrılıyorsa)
  async getEvents(params?: any) {
    return await this.get_many(params);
  }

  async getEventById(id: string) {
    return await this.get_one(id);
  }
}

export const eventRepository = new EventRepository();
