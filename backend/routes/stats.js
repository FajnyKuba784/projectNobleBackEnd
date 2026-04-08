const express = require('express');
const router = express.Router();
const { getDB } = require('../db');

// GET /api/stats/categories - Liczba laureatów w każdej kategorii
router.get('/categories', async (req, res) => {
  try {
    const db = getDB();
    const stats = await db.collection('laureates').aggregate([
      { $unwind: "$prizes" },
      { $group: { _id: "$prizes.category", count: { $sum: 1 } } },
      { $project: { name: "$_id", count: 1, _id: 0 } },
      { $sort: { count: -1 } }
    ]).toArray();
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: 'Błąd statystyk kategorii' });
  }
});

// GET /api/stats/countries - Top 10 krajów
router.get('/countries', async (req, res) => {
  try {
    const db = getDB();
    const stats = await db.collection('laureates').aggregate([
      { $match: { bornCountry: { $exists: true, $ne: null } } },
      { $group: { _id: "$bornCountry", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 },
      { $project: { country: "$_id", count: 1, _id: 0 } }
    ]).toArray();
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: 'Błąd statystyk krajów' });
  }
});

// GET /api/stats/years - Nagrody wg roku
router.get('/years', async (req, res) => {
  try {
    const db = getDB();
    const stats = await db.collection('laureates').aggregate([
      { $unwind: "$prizes" },
      { $group: { _id: "$prizes.year", count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
      { $project: { year: "$_id", count: 1, _id: 0 } }
    ]).toArray();
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: 'Błąd statystyk lat' });
  }
});

router.get('/countries', async (req, res) => {
  try {
    const db = getDB();
    const stats = await db.collection('laureates').aggregate([
      { $match: { bornCountry: { $exists: true, $ne: "" } } },
      { $group: { _id: "$bornCountry", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 },
      { $project: { name: "$_id", value: "$count", _id: 0 } }
    ]).toArray();
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: 'Błąd statystyk krajów' });
  }
});

module.exports = router;