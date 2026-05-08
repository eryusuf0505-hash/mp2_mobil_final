import axiosInstance from '../../core/api/axios';

export interface IMessage {
  _id?: string;
  id?: string;
  content: string;
  sender: string;
  communityId: string;
  createdAt?: string;
}

export class MessageRepository {
  private endpoint = '/communities';

  async getMessages(communityId: string): Promise<IMessage[]> {
    try {
      const response = await axiosInstance.get(`${this.endpoint}/${communityId}/messages`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching messages for community ${communityId}:`, error);
      throw error;
    }
  }

  async sendMessage(communityId: string, content: string, sender: string): Promise<IMessage> {
    try {
      const response = await axiosInstance.post(`${this.endpoint}/${communityId}/messages`, {
        content,
        sender
      });
      return response.data;
    } catch (error) {
      console.error(`Error sending message to community ${communityId}:`, error);
      throw error;
    }
  }
}

export const messageRepository = new MessageRepository();
