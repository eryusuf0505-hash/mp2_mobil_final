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
  { id: '7', name: 'E-Spor Arena', description: 'Turnuvalar, takım eşleşmeleri ve oyun dünyası.', members: [], imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800' },
  { id: '8', name: 'Girişimcilik ve Startup', description: 'Yeni fikirler, melek yatırımcılar ve startup kültürü.', members: [], imageUrl: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?w=800' },
  { id: '9', name: 'Kitap Kurtları', description: 'Aylık kitap okumaları, incelemeler ve edebiyat sohbetleri.', members: [], imageUrl: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800' },
  { id: '10', name: 'Yoga ve Meditasyon', description: 'Güneşin doğuşunda sabah yogası ve farkındalık pratikleri.', members: [], imageUrl: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800' },
  { id: '11', name: 'Bisiklet Tutkunları', description: 'Şehir içi ve doğa bisiklet rotaları, grup sürüşleri.', members: [], imageUrl: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=800' },
  { id: '12', name: 'Bağımsız Sinema', description: 'Klasik filmler, festivaller ve bağımsız yönetmenler.', members: [], imageUrl: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800' },
  { id: '13', name: 'Gitar ve Müzik Teorisi', description: 'Akorlar, riffler, doğaçlama ve müzisyenlerle tanışma.', members: [], imageUrl: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=800' },
  { id: '14', name: 'Uzay ve Astronomi', description: 'Teleskop gözlemleri, gökbilim haberleri ve uzay teknolojileri.', members: [], imageUrl: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=800' },
  { id: '15', name: 'Web Geliştiricileri TR', description: 'React, Node.js, Vue ve modern web teknolojileri tartışmaları.', members: [], imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800' },
  { id: '16', name: 'Klasik Otomobiller', description: 'Nostaljik araç restorasyonları ve klasik araba buluşmaları.', members: [], imageUrl: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800' },
  { id: '17', name: 'Sokak Hayvanları Yardımlaşma', description: 'Can dostlarımız için barınak destekleri ve sahiplendirme.', members: [], imageUrl: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=800' }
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

// Yeni topluluk oluştur (Admin Paneli için)
router.post('/', (req, res) => {
  const newCommunity = {
    id: Date.now().toString(),
    name: req.body.name,
    description: req.body.description,
    members: [],
    imageUrl: req.body.imageUrl || 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800',
    category: req.body.category,
    city: req.body.city
  };
  communities.push(newCommunity);
  res.status(201).json(newCommunity);
});

// Topluluk sil (Admin Paneli için)
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const initialLength = communities.length;
  communities = communities.filter(c => c.id !== id);
  
  if (communities.length < initialLength) {
    // Topluluğa ait mesajları da temizle
    delete messages[id];
    res.json({ message: 'Topluluk başarıyla silindi' });
  } else {
    res.status(404).json({ message: 'Topluluk bulunamadı' });
  }
});

export default router;
