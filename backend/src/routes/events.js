import express from 'express';
import { Event } from '../models/Event.js';

const router = express.Router();

// Get all events with basic filtering
router.get('/', async (req, res) => {
  try {
    const { category, search } = req.query;
    let query = { silindi_mi: { $ne: true } };

    if (category && category !== 'Hepsi') {
      query.category = category;
    }

    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }

    const events = await Event.find(query).sort({ olusturulma_tarihi: -1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create event
router.post('/', async (req, res) => {
  try {
    const event = new Event(req.body);
    await event.save();
    res.status(201).json(event);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete event
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    // Hard delete or soft delete, let's hard delete for simplicity or soft delete if supported. 
    // The Event model has baseSchemaFields which includes silindi_mi (soft delete).
    const event = await Event.findById(id);
    if (!event) {
      return res.status(404).json({ message: 'Etkinlik bulunamadı' });
    }
    
    // Hard delete for admin panel to actually remove it
    await Event.findByIdAndDelete(id);
    
    res.json({ message: 'Etkinlik başarıyla silindi' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
