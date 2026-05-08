import { BaseManager } from '../../base/BaseManager';
import { IEvent, eventRepository } from './Event.repository';

export class EventManager extends BaseManager<IEvent> {
  constructor() {
    super(eventRepository);
  }

  async getFilteredEvents(filters: any = {}, page = 1, limit = 10) {
    try {
      // Backend'deki 400 hatasını önlemek için sıralama (sort) parametresini şimdilik göndermiyoruz
      // veya backend'in beklediği düz metin formatına çekiyoruz.
      const options = { 
        page, 
        limit 
      };
      
      return await this.repository.get_many(filters, options);
    } catch (error) {
      console.error('getFilteredEvents Hatası:', error);
      throw error;
    }
  }

  async getRecentEvents() {
    return await this.getFilteredEvents({}, 1, 5);
  }
}

export const eventManager = new EventManager();
