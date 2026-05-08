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

export default router;
