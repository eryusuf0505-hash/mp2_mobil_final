import axiosInstance from '../../../core/api/axios';

export const eventService = {
  getEvents: async (params?: any) => {
    const response = await axiosInstance.get('/events', { params });
    return response.data;
  },
  
  getEventById: async (id: string) => {
    const response = await axiosInstance.get(`/events/${id}`);
    return response.data;
  },
  
  createEvent: async (eventData: any) => {
    const response = await axiosInstance.post('/events', eventData);
    return response.data;
  },
  
  updateEvent: async (id: string, eventData: any) => {
    const response = await axiosInstance.put(`/events/${id}`, eventData);
    return response.data;
  },
  
  deleteEvent: async (id: string) => {
    const response = await axiosInstance.delete(`/events/${id}`);
    return response.data;
  }
};
