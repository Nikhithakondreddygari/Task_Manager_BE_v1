const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');
const tenantMiddleware = require('../middlewares/tenantMiddleware');

router.use(authMiddleware);
router.use(tenantMiddleware);

router.post('/', roleMiddleware(['admin','manager','employee']), taskController.create);
router.get('/', taskController.list);
router.get('/:id', taskController.get);
router.put('/:id', roleMiddleware(['admin','manager']), taskController.update);
router.delete('/:id', roleMiddleware(['admin']), taskController.remove);

module.exports = router;
