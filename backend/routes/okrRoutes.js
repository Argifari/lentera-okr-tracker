import express from 'express';
import { 
  getOkrState, 
  updateWeeklyProgress, 
  updateProfile, 
  updateKRField 
} from '../controllers/okrController.js';
import { 
  requireAuth, 
  validateWeeklyInput 
} from '../middlewares/authMiddleware.js';

const router = express.Router();

/**
 * @route   GET /api/okr/state
 * @desc    Mengambil seluruh arsitektur data dinamis (progres) dan data statis divisi
 * @access  Public (Dapat diakses langsung untuk keperluan render dashboard awal)
 */
router.get('/state', getOkrState);

/**
 * @route   POST /api/okr/update-weekly
 * @desc    Memperbarui nilai capaian mingguan KR (W1 - W12) beserta pembuatan Audit Log
 * @access  Protected (Wajib login fungsionaris & melewati validasi rentang angka 0-100)
 */
router.post('/update-weekly', requireAuth, validateWeeklyInput, updateWeeklyProgress);

/**
 * @route   POST /api/okr/update-profile
 * @desc    Memperbarui field komponen data profil fungsionaris lewat Edit Mode
 * @access  Protected (Wajib login fungsionaris)
 */
router.post('/update-profile', requireAuth, updateProfile);

/**
 * @route   POST /api/okr/update-kr-field
 * @desc    Memperbarui komponen kualitatif KR (Target, Baseline, Inisiatif, Mitigasi)
 * @access  Protected (Wajib login fungsionaris)
 */
router.post('/update-kr-field', requireAuth, updateKRField);

export default router;