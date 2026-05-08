import { authService } from './services/authService';

export class AuthRepository {
  async login(credentials: any) {
    try {
      return await authService.login(credentials);
    } catch (error) {
      throw error;
    }
  }

  async register(userData: any) {
    try {
      return await authService.register(userData);
    } catch (error) {
      throw error;
    }
  }
}

export const authRepository = new AuthRepository();
