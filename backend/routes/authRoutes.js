import express from 'express';
import { login, logout } from '../controllers/authController.js';

const router = express.Router();

/**
 * @route   POST /api/auth/login
 * @desc    Proses masuk ke sistem menggunakan kredensial kabinet
 * @access  Public
 */
router.post('/login', login);

/**
 * @route   POST /api/auth/logout
 * @desc    Proses keluar dari sistem Lentera OKR Tracker
 * @access  Public
 */
router.post('/logout', logout);

export default router;