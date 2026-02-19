import express from 'express'
import { addScores, getFiftyRows } from '../controllers/controllers.js';





const router = express.Router();

router.get("/fiftyrows",getFiftyRows)
router.post("/scores",addScores)

export default router