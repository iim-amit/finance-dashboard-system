const express = require('express');
const { authenticate, requireRole } = require('./middlewares/authMiddleware');
const authController = require('./controllers/authController');
const userController = require('./controllers/userController');
const recordController = require('./controllers/recordController');
const dashboardController = require('./controllers/dashboardController');

const router = express.Router();

// --- Public Routes ---
router.post('/login', authController.login);

// Apply JWT auth to all routes below this line
router.use(authenticate);

// --- Dashboard Routes ---
router.get('/dashboard/summary', requireRole(['Viewer', 'Analyst', 'Admin']), dashboardController.getSummary);

// --- Record Routes ---
router.get('/records', requireRole(['Analyst', 'Admin']), recordController.getRecords);
router.post('/records', requireRole(['Admin']), recordController.createRecord);
router.put('/records/:id', requireRole(['Admin']), recordController.updateRecord);
router.delete('/records/:id', requireRole(['Admin']), recordController.deleteRecord);

// --- User Routes ---
router.get('/users', requireRole(['Admin']), userController.getAllUsers);
router.post('/users', requireRole(['Admin']), userController.createUser);

module.exports = router;