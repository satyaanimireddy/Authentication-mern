import express from 'express'
import { getProfile, googleLogin } from '../controllers/authcontroller.js'
import { protect } from "../middleware/authMiddleware.js"

const router = express.Router()
router.post('/google', googleLogin)
router.get('/profile', protect, getProfile)

export default router