import axiosInstance from '../core/api/axios';

export class BaseRepository<T> {
  protected endpoint: string;

  constructor(endpoint: string) {
    this.endpoint = endpoint;
  }

  // Yeni isimlendirme standartları
  async get_many(filters = {}, options = {}) {
    try {
      const response = await axiosInstance.get(this.endpoint, {
        params: { ...filters, ...options },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async get_one(id: string) {
    try {
      const response = await axiosInstance.get(`${this.endpoint}/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async create(data: Partial<T>) {
    try {
      const response = await axiosInstance.post(this.endpoint, data);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async patch(id: string, data: Partial<T>) {
    try {
      const response = await axiosInstance.patch(`${this.endpoint}/${id}`, data);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async soft_delete(id: string) {
    try {
      // Soft delete genellikle bir patch işlemidir
      const response = await axiosInstance.patch(`${this.endpoint}/${id}`, { silindi_mi: true });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async hard_delete(id: string) {
    try {
      const response = await axiosInstance.delete(`${this.endpoint}/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  // Geriye dönük uyumluluk ve aliases
  async findMany(filters = {}, options = {}) {
    return await this.get_many(filters, options);
  }

  async findById(id: string) {
    return await this.get_one(id);
  }

  async update(id: string, data: Partial<T>) {
    return await this.patch(id, data);
  }

  async delete(id: string) {
    return await this.soft_delete(id);
  }
}
