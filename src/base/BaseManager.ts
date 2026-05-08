import { BaseRepository } from './BaseRepository';

export class BaseManager<T> {
  protected repository: BaseRepository<T>;

  constructor(repository: BaseRepository<T>) {
    this.repository = repository;
  }

  async getAll(filters = {}, options = {}) {
    try {
      return await this.repository.get_many(filters, options);
    } catch (error) {
      console.error('Manager getAll Hatası:', error);
      throw error;
    }
  }

  async getById(id: string) {
    try {
      return await this.repository.get_one(id);
    } catch (error) {
      console.error('Manager getById Hatası:', error);
      throw error;
    }
  }

  async create(data: Partial<T>) {
    try {
      return await this.repository.create(data);
    } catch (error) {
      console.error('Manager create Hatası:', error);
      throw error;
    }
  }

  async update(id: string, data: Partial<T>) {
    try {
      return await this.repository.patch(id, data);
    } catch (error) {
      console.error('Manager update Hatası:', error);
      throw error;
    }
  }

  async delete(id: string, hard = false) {
    try {
      if (hard) {
        return await this.repository.hard_delete(id);
      }
      return await this.repository.soft_delete(id);
    } catch (error) {
      console.error('Manager delete Hatası:', error);
      throw error;
    }
  }
}
