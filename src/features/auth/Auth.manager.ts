import * as SecureStore from 'expo-secure-store';
import { authRepository } from './Auth.repository';

export class AuthManager {
  async login(credentials: any) {
    try {
      const result = await authRepository.login(credentials);
      if (result && result.token) {
        // AsyncStorage yerine Expo SecureStore kullanıyoruz (daha güvenli ve uyumlu)
        await SecureStore.setItemAsync('userToken', result.token);
        await SecureStore.setItemAsync('userData', JSON.stringify(result.user));
      }
      return result;
    } catch (error) {
      console.error('Login Hatası:', error);
      throw error;
    }
  }

  async logout() {
    await SecureStore.deleteItemAsync('userToken');
    await SecureStore.deleteItemAsync('userData');
    await SecureStore.deleteItemAsync('isGuest');
  }

  async setGuestSession() {
    await SecureStore.setItemAsync('isGuest', 'true');
    await SecureStore.setItemAsync('userData', JSON.stringify({ name: 'Misafir', role: 'MİSAFİR' }));
  }

  async isGuest() {
    const guest = await SecureStore.getItemAsync('isGuest');
    return guest === 'true';
  }

  async isAuthenticated() {
    const token = await SecureStore.getItemAsync('userToken');
    const guest = await SecureStore.getItemAsync('isGuest');
    return !!token || guest === 'true';
  }

  async getCurrentUser() {
    const user = await SecureStore.getItemAsync('userData');
    return user ? JSON.parse(user) : null;
  }
}

export const authManager = new AuthManager();
