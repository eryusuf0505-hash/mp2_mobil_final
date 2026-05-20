import mongoose from 'mongoose';
import { baseSchemaFields, baseSchemaOptions } from '../base/BaseModel.js';

const eventSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Etkinlik adı zorunludur.'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Açıklama zorunludur.']
  },
  date: {
    type: String,
    required: [true, 'Tarih zorunludur.']
  },
  city: {
    type: String,
    required: [true, 'Şehir zorunludur.']
  },
  category: {
    type: String,
    required: [true, 'Kategori zorunludur.']
  },
  imageUrl: {
    type: String,
    default: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800'
  },
  organizer: {
    type: String,
    default: 'Anonim'
  },
  participants: [{
    type: String
  }],
  iban: {
    type: String,
    required: false
  },
  ...baseSchemaFields
}, baseSchemaOptions);

export const Event = mongoose.model('Event', eventSchema);
