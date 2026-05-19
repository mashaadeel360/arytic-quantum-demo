import SmartCard from "../models/SmartCard.js";

export const createSmartCard = async (req, res) => {
  try {
    const card = await SmartCard.create(req.body);
    res.json(card);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getSmartCard = async (req, res) => {
  try {
    const card = await SmartCard.findOne({ userId: req.params.userId });
    if (!card) return res.status(404).json({ error: "SmartCard not found" });
    res.json(card);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
