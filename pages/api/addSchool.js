import { connectDB } from "../../lib/db";
import multer from "multer";
import { createRouter } from "next-connect";

const upload = multer({ dest: "public/schoolImages/" });
const router = createRouter();

router.use(upload.single("image"));

router.post(async (req, res) => {
  try {
    const { name, address, city, state, contact, email_id } = req.body;
    const image = req.file ? `/schoolImages/${req.file.filename}` : "";

    const db = await connectDB();
    await db.execute(
      "INSERT INTO schools (name, address, city, state, contact, image, email_id) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [name, address, city, state, contact, image, email_id]
    );

    res.status(200).json({ message: "School added successfully" });
  } catch (err) {
    console.error("AddSchool API Error:", err); // ✅ log error in terminal
    res.status(500).json({ error: err.message }); // ✅ return real error
  }
});

export default router.handler();

export const config = {
  api: {
    bodyParser: false, // ✅ Required for file uploads
  },
};
