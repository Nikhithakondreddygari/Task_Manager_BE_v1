const express = require('express');
const router = express.Router();

const authRoutes = require('./auth');
const projectRoutes = require('./projects');
const taskRoutes = require('./tasks');

router.use('/auth', authRoutes);
router.use('/projects', projectRoutes);
router.use('/tasks', taskRoutes);

// Placeholder mounts for other modules
router.use('/clients', (req, res) => res.status(501).json({ error: 'Clients endpoints not implemented in scaffold' }));
router.use('/employees', (req, res) => res.status(501).json({ error: 'Employees endpoints not implemented in scaffold' }));
router.use('/documents', (req, res) => res.status(501).json({ error: 'Documents endpoints not implemented in scaffold' }));
router.use('/reports', (req, res) => res.status(501).json({ error: 'Reports endpoints not implemented in scaffold' }));
router.use('/notifications', (req, res) => res.status(501).json({ error: 'Notifications endpoints not implemented in scaffold' }));
router.use('/settings', (req, res) => res.status(501).json({ error: 'Settings endpoints not implemented in scaffold' }));
router.use('/dashboard', (req, res) => res.status(501).json({ error: 'Dashboard endpoints not implemented in scaffold' }));

module.exports = router;
