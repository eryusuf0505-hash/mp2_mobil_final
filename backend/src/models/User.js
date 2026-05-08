import mongoose from 'mongoose';
import { baseSchemaFields, baseSchemaOptions } from '../base/BaseModel.js';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'İsim alanı zorunludur.'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'E-posta alanı zorunludur.'],
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: [true, 'Şifre alanı zorunludur.'],
    minlength: 6,
    select: false
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },
  ...baseSchemaFields
}, baseSchemaOptions);

export const User = mongoose.model('User', userSchema);
