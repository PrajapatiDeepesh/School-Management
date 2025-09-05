import { connectDB } from "../../lib/db";

export default async function handler(req, res) {
  try {
    const db = await connectDB();
    const [rows] = await db.execute("SELECT * FROM schools");
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
