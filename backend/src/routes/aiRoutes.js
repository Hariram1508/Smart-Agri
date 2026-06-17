import express from "express";
import multer from "multer";
import { recommendCrop, detectDisease, getHistory } from "../controllers/aiController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

// Store uploaded image in memory (we forward it straight to Claude, no disk storage needed)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB max
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed."));
    }
  },
});

router.post("/crop-recommendation", protect, recommendCrop);
router.post("/disease-detection", protect, upload.single("leaf"), detectDisease);
router.get("/history", protect, getHistory);

export default router;
