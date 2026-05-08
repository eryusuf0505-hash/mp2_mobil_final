import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectToDatabase } from './src/config/db.js';
import authRoutes from './src/routes/auth.js';
import eventRoutes from './src/routes/events.js';
import communityRoutes from './src/routes/communities.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// İstekleri logla (Debug için)
app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
  next();
});

// Veritabanı Bağlantısı
connectToDatabase();

// Rotalar
app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/communities', communityRoutes);

// Test Rotaları
app.get('/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

app.get('/', (req, res) => {
  res.send('Event App Backend Çalışıyor 🚀');
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Sunucu http://localhost:${PORT} adresinde çalışıyor`);
  console.log(`🌐 Dış ağ erişimi için IP adresinizi kullanın`);
});
