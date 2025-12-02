const express = require('express');
const router = express.Router();
const projectController = require('../controllers/projectController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');
const tenantMiddleware = require('../middlewares/tenantMiddleware');

// All project routes require authentication and tenant scoping
router.use(authMiddleware);
router.use(tenantMiddleware);

router.post('/', roleMiddleware(['admin','manager']), projectController.create);
router.get('/', projectController.list);
router.get('/:id', projectController.get);
router.put('/:id', roleMiddleware(['admin','manager']), projectController.update);
router.delete('/:id', roleMiddleware(['admin']), projectController.remove);

module.exports = router;
