import mongoose from 'mongoose';
import { connectToDatabase } from './src/config/db.js';
import { Event } from './src/models/Event.js';

const MOCK_EVENTS = [
  {
    name: 'Afterlife İstanbul',
    description: 'Tale Of Us sunar: Afterlife İstanbul. Epik bir görsel ve işitsel deneyim.',
    date: '24 Mayıs 2024',
    city: 'İstanbul',
    category: 'Konser',
    imageUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800',
    organizer: 'Generic Music',
    participants: ['Ahmet', 'Mehmet']
  },
  {
    name: 'Tech Summit 2024',
    description: 'Yapay zeka ve gelecek teknolojilerin tartışıldığı en büyük zirve.',
    date: '12 Haziran 2024',
    city: 'Ankara',
    category: 'Teknoloji',
    imageUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800',
    organizer: 'Tech Turkey',
    participants: []
  },
  {
    name: 'Ege Gastronomi Festivali',
    description: 'Ege mutfağının eşsiz lezzetleri ile tanışın.',
    date: '05 Temmuz 2024',
    city: 'İzmir',
    category: 'Yemek',
    imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800',
    organizer: 'İzmir BŞB',
    participants: ['Ayşe']
  },
  {
    name: 'Antalya Maratonu',
    description: 'Akdeniz sahilinde koşu keyfi.',
    date: '20 Mayıs 2024',
    city: 'Antalya',
    category: 'Spor',
    imageUrl: 'https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?w=800',
    organizer: 'Antalya Spor',
    participants: []
  }
];

const seedDatabase = async () => {
  try {
    await connectToDatabase();
    
    // Mevcut verileri temizle
    await Event.deleteMany({});
    console.log('🗑️ Eski etkinlikler silindi');

    // Yeni verileri ekle
    await Event.insertMany(MOCK_EVENTS);
    console.log('✅ Örnek etkinlikler eklendi');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding hatası:', error);
    process.exit(1);
  }
};

seedDatabase();
