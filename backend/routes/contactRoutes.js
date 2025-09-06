import { Router } from "express";
import Contact from "../models/Contact.js";

const router = Router();

router.post("/", async (req, res) => {
  const { name, email, phone, message } = req.body;
  const saved = await Contact.create({ name, email, phone, message });
  res.json({ ok: true, id: saved._id });
});

export default router;
