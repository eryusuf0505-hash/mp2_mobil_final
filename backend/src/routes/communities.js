import express from 'express';
const router = express.Router();

// Mock veritabanı (Mevcut yapı bozulmasın diye şimdilik basit tutuyoruz)
let communities = [
  { id: '1', name: 'Modifiye & Drift TR', description: 'JDM, modifiye ve drift tutkunları.', members: [], imageUrl: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70' },
  { id: '2', name: 'AI & Future Tech', description: 'Yapay zeka ve makine öğrenmesi.', members: [], imageUrl: 'https://images.unsplash.com/photo-1540575861501-7ad0582373f0' }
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
