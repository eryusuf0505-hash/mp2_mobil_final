import { Schema } from 'mongoose';

/**
 * Tüm modellerde ortak olan alanlar (Hocanın istediği Türkçe isimlendirme)
 */
export const baseSchemaFields = {
  aktif_mi: { 
    type: Boolean, 
    default: true 
  },
  silindi_mi: { 
    type: Boolean, 
    default: false 
  }
};

/**
 * Tarihleri otomatik atan ayarlar
 */
export const baseSchemaOptions = {
  timestamps: {
    createdAt: 'olusturulma_tarihi',
    updatedAt: 'guncellenme_tarihi'
  }
};
