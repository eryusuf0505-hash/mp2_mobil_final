import express from 'express';
const router = express.Router();

// Mock veritabanı
let communities = [
  { id: '1', name: 'Modifiye & Drift TR', description: 'JDM, modifiye ve drift tutkunları için buluşma noktası.', members: [], imageUrl: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800' },
  { id: '2', name: 'AI & Future Tech', description: 'Yapay zeka, makine öğrenmesi ve gelecek teknolojileri.', members: [], imageUrl: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800' },
  { id: '3', name: 'İstanbul Gurme Kaşifleri', description: 'Şehrin gizli lezzet duraklarını beraber keşfediyoruz.', members: [], imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800' },
  { id: '4', name: 'Kadraj Tutkunları', description: 'Sokak fotoğrafçılığı ve teknik ipuçları.', members: [], imageUrl: 'https://images.unsplash.com/photo-1452784444945-3f422708fe5e?w=800' },
  { id: '5', name: 'Doğa ve Kampçılık', description: 'Hafta sonu kaçamakları ve trekking rotaları.', members: [], imageUrl: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800' },
  { id: '6', name: 'Pikap & Vinyl Kültürü', description: 'Plak koleksiyoncuları ve müzik tutkunları.', members: [], imageUrl: 'https://images.unsplash.com/photo-1539375665275-f9ad415ef9ac?w=800' },
  { id: '7', name: 'E-Spor Arena', description: 'Turnuvalar, takım eşleşmeleri ve oyun dünyası.', members: [], imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800' }
];

let messages = {}; // communityId -> []

// Tüm toplulukları getir
router.get('/', (req, res) => {
  res.json(communities);
});

// Topluluğu güncelle (Katılma işlemi için)
router.patch('/:id', (req, res) => {
  const { id } = req.params;
  const updateData = req.body;
  
  const index = communities.findIndex(c => c.id === id);
  if (index !== -1) {
    communities[index] = { ...communities[index], ...updateData };
    res.json(communities[index]);
  } else {
    res.status(404).json({ message: 'Topluluk bulunamadı' });
  }
});

// Belirli bir topluluğun mesajlarını getir
router.get('/:id/messages', (req, res) => {
  const { id } = req.params;
  res.json(messages[id] || []);
});

// Mesaj gönder
router.post('/:id/messages', (req, res) => {
  const { id } = req.params;
  const { content, sender } = req.body;
  
  const newMessage = {
    id: Date.now().toString(),
    content,
    sender,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    communityId: id
  };

  if (!messages[id]) messages[id] = [];
  messages[id].push(newMessage);
  
  res.status(201).json(newMessage);
});

export default router;
