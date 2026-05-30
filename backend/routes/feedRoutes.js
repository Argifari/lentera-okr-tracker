import express from 'express';
import { getAllFeeds, createFeed } from '../controllers/feedController.js';
import { requireAuth } from '../middlewares/authMiddleware.js';

const router = express.Router();

/**
 * @route   GET /api/feed
 * @desc    Mengambil semua data pembaruan aktivitas (Live Feed) kabinet
 * @access  Public (Dapat dilihat oleh seluruh pengurus tanpa login)
 */
router.get('/', getAllFeeds);

/**
 * @route   POST /api/feed/post
 * @desc    Membuat kiriman atau pengumuman update progres baru dari divisi
 * @access  Protected (Wajib menyertakan otorisasi login fungsionaris)
 */
router.post('/post', requireAuth, createFeed);

export default router;