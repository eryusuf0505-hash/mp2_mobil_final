// Bu dosya uygulama genelindeki ortam değişkenlerini yönetir.
// BlueStacks/Emulator erişimi için bilgisayarın yerel IP adresi kullanılmalıdır.

export const ENV = {
  // Geliştirme aşamasında kendi IP adresinizi buraya yazın
  DEV_API_URL: 'http://10.217.89.98:3000/api',
  PROD_API_URL: 'https://api.yourdomain.com/api', // Gelecekteki prod URL
  IS_DEV: true
};

export const getBaseURL = () => {
  return ENV.IS_DEV ? ENV.DEV_API_URL : ENV.PROD_API_URL;
};
