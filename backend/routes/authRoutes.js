const express = require('express');
const router = express.Router();

const { register, login, getMe, updateProfile, forgotPassword, resetPassword, deleteUser } = require('../controllers/authController');


const auth = require('../middleware/auth');

router.post('/register', register);
router.post('/login', login);
router.get('/me', auth, getMe);
router.put('/update', auth, updateProfile);
router.delete('/delete', auth, deleteUser);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);
module.exports = router;