import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import { getBaseURL } from '../config/env';

const axiosInstance = axios.create({
  baseURL: getBaseURL(),
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Her isteğe varsa JWT token ekle
axiosInstance.interceptors.request.use(
  async (config) => {
    const token = await SecureStore.getItemAsync('userToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Merkezi hata yönetimi
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const originalRequest = error.config;
    
    // Geliştirici için detaylı log
    console.error('API Error Details:', {
      url: originalRequest?.url,
      method: originalRequest?.method,
      status: error.response?.status,
      message: error.message,
      data: error.response?.data
    });

    // Kullanıcı dostu mesaj oluşturma
    let friendlyMessage = 'Bir ağ hatası oluştu. Lütfen bağlantınızı kontrol edin.';

    if (error.code === 'ECONNABORTED') {
      friendlyMessage = 'İstek zaman aşımına uğradı. Sunucu çok geç yanıt veriyor.';
    } else if (error.message === 'Network Error') {
      friendlyMessage = 'Sunucuya bağlanılamadı. Lütfen backend sunucusunun çalıştığından ve IP adresinin doğru olduğundan emin olun.';
    } else if (error.response) {
      // Sunucu bir hata kodu döndürdü
      const status = error.response.status;
      const serverMessage = error.response.data?.message;

      if (status === 401) {
        friendlyMessage = 'Oturumunuzun süresi dolmuş veya yetkiniz yok.';
      } else if (status === 404) {
        friendlyMessage = 'İstenen kaynak sunucuda bulunamadı.';
      } else if (status >= 500) {
        friendlyMessage = 'Sunucu tarafında bir hata oluştu. Lütfen daha sonra tekrar deneyin.';
      } else if (serverMessage) {
        friendlyMessage = serverMessage;
      }
    }

    // Hatayı özel bir property ile fırlatıyoruz ki UI tarafında kolayca gösterilebilsin
    const enhancedError = {
      ...error,
      friendlyMessage
    };

    return Promise.reject(enhancedError);
  }
);

export default axiosInstance;
