const express = require("express");
const router = express.Router();
const { getDB } = require("../db");
const { ObjectId } = require("mongodb");

// GET /api/laureates
router.get("/", async (req, res) => {
  try {
    const { category, year, country, search } = req.query;
    const filter = {};

    if (category) filter["prizes.category"] = category;
    if (year) filter["prizes.year"] = year;
    if (country) filter["bornCountry"] = new RegExp(country, "i");

    if (search) {
      filter["$or"] = [
        { firstname: new RegExp(search, "i") },
        { surname: new RegExp(search, "i") },
      ];
    }

    const db = getDB();
    const laureates = await db.collection("laureates").find(filter).toArray();
    res.json(laureates);
  } catch (error) {
    res.status(500).json({ error: "Błąd podczas pobierania laureatów" });
  }
});

// GET /api/laureates/:id
router.get("/:id", async (req, res) => {
  try {
    const db = getDB();
    const id = req.params.id;
    const query = ObjectId.isValid(id) ? { _id: new ObjectId(id) } : { id: id };

    const laureate = await db.collection("laureates").findOne(query);
    if (!laureate)
      return res.status(404).json({ error: "Nie znaleziono laureata" });
    res.json(laureate);
  } catch (error) {
    res.status(500).json({ error: "Błąd podczas pobierania szczegółów" });
  }
});

module.exports = router;
